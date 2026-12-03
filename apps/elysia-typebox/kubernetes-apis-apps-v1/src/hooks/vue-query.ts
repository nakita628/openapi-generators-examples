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

export function getApisKey() {
  return ['apis'] as const
}

export function getApisAppsV1IndexQueryKey() {
  return ['apis', '/apis/apps/v1/'] as const
}

export function getApisAppsV1IndexQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.get>[0],
) {
  return {
    queryKey: getApisAppsV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apis.apps.v1.get>>, { error: null }>['data'],
          ReturnType<typeof getApisAppsV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.get({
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

export function getApisAppsV1ControllerrevisionsQueryKey() {
  return ['apis', '/apis/apps/v1/controllerrevisions'] as const
}

export function getApisAppsV1ControllerrevisionsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.controllerrevisions.get>[0],
) {
  return {
    queryKey: getApisAppsV1ControllerrevisionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.controllerrevisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1Controllerrevisions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.controllerrevisions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1ControllerrevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.controllerrevisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1ControllerrevisionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.controllerrevisions.get({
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

export function getApisAppsV1DaemonsetsQueryKey() {
  return ['apis', '/apis/apps/v1/daemonsets'] as const
}

export function getApisAppsV1DaemonsetsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.daemonsets.get>[0],
) {
  return {
    queryKey: getApisAppsV1DaemonsetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.daemonsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1Daemonsets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.daemonsets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1DaemonsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.daemonsets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1DaemonsetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.daemonsets.get({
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

export function getApisAppsV1DeploymentsQueryKey() {
  return ['apis', '/apis/apps/v1/deployments'] as const
}

export function getApisAppsV1DeploymentsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.deployments.get>[0],
) {
  return {
    queryKey: getApisAppsV1DeploymentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1Deployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.deployments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1DeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1DeploymentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.deployments.get({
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

export function getApisAppsV1NamespacesNamespaceControllerrevisionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceControllerrevisionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceControllerrevisionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .controllerrevisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceControllerrevisions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceControllerrevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceControllerrevisionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .controllerrevisions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .controllerrevisions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAppsV1NamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisAppsV1NamespacesNamespaceControllerrevisionsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .controllerrevisions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceControllerrevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/controllerrevisions/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .controllerrevisions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceControllerrevisionsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceControllerrevisionsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .controllerrevisions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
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
        .namespaces(toValue(params))
        .controllerrevisions(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceControllerrevisionsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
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
        .namespaces(toValue(params))
        .controllerrevisions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceControllerrevisionsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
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
        .namespaces(toValue(params))
        .controllerrevisions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceControllerrevisionsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['controllerrevisions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchApisAppsV1NamespacesNamespaceControllerrevisionsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDaemonsetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/daemonsets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDaemonsetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0],
) {
  return {
    queryKey: computed(() => getApisAppsV1NamespacesNamespaceDaemonsetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .daemonsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceDaemonsets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceDaemonsetsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .daemonsets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .daemonsets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAppsV1NamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisAppsV1NamespacesNamespaceDaemonsetsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .daemonsets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceDaemonsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceDaemonsetsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .daemonsets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceDaemonsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceDaemonsetsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .daemonsets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .daemonsets(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceDaemonsetsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .daemonsets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceDaemonsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .daemonsets(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceDaemonsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/daemonsets/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .daemonsets(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .daemonsets(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .daemonsets(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .daemonsets(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['daemonsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getApisAppsV1NamespacesNamespaceDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceDeployments<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceDeploymentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAppsV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisAppsV1NamespacesNamespaceDeploymentsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .deployments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceDeploymentsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDeploymentsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDeploymentsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceDeploymentsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceDeploymentsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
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
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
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
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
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
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceDeploymentsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/scale',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .scale.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceDeploymentsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['scale']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceDeploymentsNameScaleQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .deployments(toValue(params2))
          .scale.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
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
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceDeploymentsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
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
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .scale.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceDeploymentsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceDeploymentsNameScaleMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/deployments/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceDeploymentsNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .deployments(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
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
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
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
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceDeploymentsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchApisAppsV1NamespacesNamespaceDeploymentsNameStatusMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceReplicasetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceReplicasetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0],
) {
  return {
    queryKey: computed(() => getApisAppsV1NamespacesNamespaceReplicasetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .replicasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceReplicasets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceReplicasetsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .replicasets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .replicasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAppsV1NamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisAppsV1NamespacesNamespaceReplicasetsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .replicasets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceReplicasetsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceReplicasetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceReplicasetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceReplicasetsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceReplicasetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceReplicasetsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .replicasets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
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
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceReplicasetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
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
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceReplicasetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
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
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceReplicasetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceReplicasetsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/scale',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .scale.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceReplicasetsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['scale']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceReplicasetsNameScaleQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .replicasets(toValue(params2))
          .scale.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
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
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceReplicasetsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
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
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .scale.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceReplicasetsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceReplicasetsNameScaleMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/replicasets/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceReplicasetsNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .replicasets(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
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
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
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
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceReplicasetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['replicasets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchApisAppsV1NamespacesNamespaceReplicasetsNameStatusMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceStatefulsetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisAppsV1NamespacesNamespaceStatefulsetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>[0],
) {
  return {
    queryKey: computed(() => getApisAppsV1NamespacesNamespaceStatefulsetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .statefulsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceStatefulsets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceStatefulsetsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .statefulsets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .statefulsets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAppsV1NamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisAppsV1NamespacesNamespaceStatefulsetsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .statefulsets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceStatefulsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceStatefulsetsMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceStatefulsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceStatefulsetsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .statefulsets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceStatefulsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAppsV1NamespacesNamespaceStatefulsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceStatefulsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/scale',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['scale']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .scale.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['scale']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .statefulsets(toValue(params2))
          .scale.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .scale.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceStatefulsetsNameScale<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleMutationOptions<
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

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/namespaces/{namespace}/statefulsets/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1
          .namespaces(toValue(params))
          .statefulsets(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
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
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.namespaces>['statefulsets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusMutationOptions<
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

export function getApisAppsV1ReplicasetsQueryKey() {
  return ['apis', '/apis/apps/v1/replicasets'] as const
}

export function getApisAppsV1ReplicasetsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.replicasets.get>[0],
) {
  return {
    queryKey: getApisAppsV1ReplicasetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.replicasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1Replicasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.replicasets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1ReplicasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.replicasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1ReplicasetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.replicasets.get({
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

export function getApisAppsV1StatefulsetsQueryKey() {
  return ['apis', '/apis/apps/v1/statefulsets'] as const
}

export function getApisAppsV1StatefulsetsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.statefulsets.get>[0],
) {
  return {
    queryKey: getApisAppsV1StatefulsetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.statefulsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1Statefulsets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.statefulsets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1StatefulsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.statefulsets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1StatefulsetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.statefulsets.get({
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

export function getApisAppsV1WatchControllerrevisionsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/controllerrevisions'] as const
}

export function getApisAppsV1WatchControllerrevisionsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.watch.controllerrevisions.get>[0],
) {
  return {
    queryKey: getApisAppsV1WatchControllerrevisionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch.controllerrevisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchControllerrevisions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.controllerrevisions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchControllerrevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.controllerrevisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1WatchControllerrevisionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch.controllerrevisions.get({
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

export function getApisAppsV1WatchDaemonsetsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/daemonsets'] as const
}

export function getApisAppsV1WatchDaemonsetsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.watch.daemonsets.get>[0],
) {
  return {
    queryKey: getApisAppsV1WatchDaemonsetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch.daemonsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchDaemonsets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.daemonsets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchDaemonsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.daemonsets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1WatchDaemonsetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch.daemonsets.get({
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

export function getApisAppsV1WatchDeploymentsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/deployments'] as const
}

export function getApisAppsV1WatchDeploymentsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.watch.deployments.get>[0],
) {
  return {
    queryKey: getApisAppsV1WatchDeploymentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchDeployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.deployments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1WatchDeploymentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch.deployments.get({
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

export function getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions',
    toValue(params),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .controllerrevisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceControllerrevisions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1WatchNamespacesNamespaceControllerrevisionsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .controllerrevisions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/controllerrevisions/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .controllerrevisions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceControllerrevisionsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.apps.v1.watch.namespaces>['controllerrevisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .controllerrevisions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
) {
  return ['apis', '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets', toValue(params)] as const
}

export function getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .daemonsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceDaemonsets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisAppsV1WatchNamespacesNamespaceDaemonsetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .daemonsets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/daemonsets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .daemonsets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceDaemonsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['daemonsets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .daemonsets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/deployments',
    toValue(params),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceDeployments<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisAppsV1WatchNamespacesNamespaceDeploymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/deployments/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceDeploymentsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['deployments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1WatchNamespacesNamespaceDeploymentsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/replicasets',
    toValue(params),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .replicasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceReplicasets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisAppsV1WatchNamespacesNamespaceReplicasetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .replicasets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/replicasets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .replicasets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceReplicasetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['replicasets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1WatchNamespacesNamespaceReplicasetsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .replicasets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets',
    toValue(params),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .statefulsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceStatefulsets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisAppsV1WatchNamespacesNamespaceStatefulsetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .statefulsets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apps/v1/watch/namespaces/{namespace}/statefulsets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch
        .namespaces(toValue(params))
        .statefulsets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchNamespacesNamespaceStatefulsetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.apps.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.apps.v1.watch.namespaces>['statefulsets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch
          .namespaces(toValue(params))
          .statefulsets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAppsV1WatchReplicasetsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/replicasets'] as const
}

export function getApisAppsV1WatchReplicasetsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.watch.replicasets.get>[0],
) {
  return {
    queryKey: getApisAppsV1WatchReplicasetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch.replicasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchReplicasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.replicasets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchReplicasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.replicasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1WatchReplicasetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch.replicasets.get({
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

export function getApisAppsV1WatchStatefulsetsQueryKey() {
  return ['apis', '/apis/apps/v1/watch/statefulsets'] as const
}

export function getApisAppsV1WatchStatefulsetsQueryOptions(
  options?: Parameters<typeof client.apis.apps.v1.watch.statefulsets.get>[0],
) {
  return {
    queryKey: getApisAppsV1WatchStatefulsetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.apps.v1.watch.statefulsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAppsV1WatchStatefulsets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.apps.v1.watch.statefulsets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAppsV1WatchStatefulsetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.apps.v1.watch.statefulsets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAppsV1WatchStatefulsetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.apps.v1.watch.statefulsets.get({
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
