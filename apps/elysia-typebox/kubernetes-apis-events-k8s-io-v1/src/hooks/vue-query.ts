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

export function getApisEventsK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/events.k8s.io/v1/'] as const
}

export function getApisEventsK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisEventsK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisEventsK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisEventsK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisEventsK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['events.k8s.io'].v1.get({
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

export function getApisEventsK8sIoV1EventsQueryKey() {
  return ['apis', '/apis/events.k8s.io/v1/events'] as const
}

export function getApisEventsK8sIoV1EventsQueryOptions(
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>[0],
) {
  return {
    queryKey: getApisEventsK8sIoV1EventsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisEventsK8sIoV1Events<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisEventsK8sIoV1EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisEventsK8sIoV1EventsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['events.k8s.io'].v1.events.get({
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

export function getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/events.k8s.io/v1/namespaces/{namespace}/events',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisEventsK8sIoV1NamespacesNamespaceEventsQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisEventsK8sIoV1NamespacesNamespaceEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['events.k8s.io']['v1']['namespaces']
                >['events']['get']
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
                  (typeof client.apis)['events.k8s.io']['v1']['namespaces']
                >['events']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisEventsK8sIoV1NamespacesNamespaceEventsMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events', 'POST'] as const
}

export function getPostApisEventsK8sIoV1NamespacesNamespaceEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisEventsK8sIoV1NamespacesNamespaceEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(toValue(params))
        .events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisEventsK8sIoV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['events.k8s.io']['v1']['namespaces']
                >['events']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['post']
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
  const mutationDefaults = getPostApisEventsK8sIoV1NamespacesNamespaceEventsMutationOptions<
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

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events', 'DELETE'] as const
}

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(toValue(params))
        .events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisEventsK8sIoV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['events.k8s.io']['v1']['namespaces']
                >['events']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['delete']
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
  const mutationDefaults = getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsMutationOptions<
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

export function getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
) {
  return [
    'apis',
    '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(toValue(params))
        .events(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
                  ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
        getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['events.k8s.io'].v1
          .namespaces(toValue(params))
          .events(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'PUT'] as const
}

export function getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(toValue(params))
        .events(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
  const mutationDefaults = getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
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

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'DELETE'] as const
}

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(toValue(params))
        .events(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
  const mutationDefaults = getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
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

export function getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'PATCH'] as const
}

export function getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(toValue(params))
        .events(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
  const mutationDefaults = getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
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

export function getApisEventsK8sIoV1WatchEventsQueryKey() {
  return ['apis', '/apis/events.k8s.io/v1/watch/events'] as const
}

export function getApisEventsK8sIoV1WatchEventsQueryOptions(
  options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>[0],
) {
  return {
    queryKey: getApisEventsK8sIoV1WatchEventsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.watch.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisEventsK8sIoV1WatchEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisEventsK8sIoV1WatchEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisEventsK8sIoV1WatchEventsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['events.k8s.io'].v1.watch.events.get({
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

export function getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/events.k8s.io/v1/watch/namespaces/{namespace}/events',
    toValue(params),
  ] as const
}

export function getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisEventsK8sIoV1WatchNamespacesNamespaceEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
                >['events']['get']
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
                  (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
                >['events']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
      >['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['events.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/events.k8s.io/v1/watch/namespaces/{namespace}/events/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .events(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisEventsK8sIoV1WatchNamespacesNamespaceEventsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
                  >['events']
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
                  ReturnType<
                    (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
                  >['events']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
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
        getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['events.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .events(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
