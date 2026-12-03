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

export function getApisRbacAuthorizationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/'] as const
}

export function getApisRbacAuthorizationK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.get({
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

export function getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', keyArgs] as const
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
  >[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.clusterrolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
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
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'rbac.authorization.k8s.io'
        ].v1.clusterrolebindings.get({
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

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', 'POST'] as const
}

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.clusterrolebindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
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
  const mutationDefaults = getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', 'DELETE'] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.clusterrolebindings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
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
  const mutationDefaults = getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
    toValue(params),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterrolebindings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
        getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterrolebindings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}', 'PUT'] as const
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterrolebindings(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
  const mutationDefaults = getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterrolebindings(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
    getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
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

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}', 'PATCH'] as const
}

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterrolebindings(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
    getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', keyArgs] as const
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
  >[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1Clusterroles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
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
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.get({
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

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolesMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', 'POST'] as const
}

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisRbacAuthorizationK8sIoV1ClusterrolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisRbacAuthorizationK8sIoV1Clusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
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
  const mutationDefaults = getPostApisRbacAuthorizationK8sIoV1ClusterrolesMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', 'DELETE'] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1Clusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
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
  const mutationDefaults = getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}',
    toValue(params),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterroles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterroles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'PUT'] as const
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterroles(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
  const mutationDefaults = getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'DELETE'] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterroles(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
  const mutationDefaults = getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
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

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'PATCH'] as const
}

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterroles(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
  const mutationDefaults = getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .rolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']['get']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(toValue(params))
          .rolebindings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    'POST',
  ] as const
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .rolebindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['post']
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
    getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .rolebindings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['delete']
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
    getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .rolebindings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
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
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['rolebindings']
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
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['rolebindings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']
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
        getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(toValue(params))
          .rolebindings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'PUT',
  ] as const
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .rolebindings(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['rolebindings']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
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
    getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .rolebindings(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['rolebindings']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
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
    getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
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

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .rolebindings(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['rolebindings']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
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
    getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['roles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['roles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']['get']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    'POST',
  ] as const
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['post']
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
    getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .roles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['delete']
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
    getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .roles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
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
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['roles']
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
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['roles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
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
        getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(toValue(params))
          .roles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'PUT',
  ] as const
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .roles(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['roles']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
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
    getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .roles(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['roles']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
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
    getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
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

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(toValue(params))
        .roles(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                  >['roles']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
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
    getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/rolebindings'] as const
}

export function getApisRbacAuthorizationK8sIoV1RolebindingsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
  >[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.rolebindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1Rolebindings<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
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
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.rolebindings.get({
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

export function getApisRbacAuthorizationK8sIoV1RolesQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/roles'] as const
}

export function getApisRbacAuthorizationK8sIoV1RolesQueryOptions(
  options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1RolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1Roles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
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
              ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1RolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1RolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.roles.get({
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

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings'] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
  >[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.watch.clusterrolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchClusterrolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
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
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'rbac.authorization.k8s.io'
        ].v1.watch.clusterrolebindings.get({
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

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings/{name}',
    toValue(params),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .clusterrolebindings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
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
        getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .clusterrolebindings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles'] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
  >[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.watch.clusterroles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchClusterroles<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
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
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'rbac.authorization.k8s.io'
        ].v1.watch.clusterroles.get({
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

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']>[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles/{name}',
    toValue(params),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .clusterroles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchClusterrolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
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
        getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .clusterroles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings',
    toValue(params),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .rolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                >['rolebindings']['get']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                >['rolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .rolebindings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .rolebindings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']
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
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                  >['rolebindings']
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
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                  >['rolebindings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']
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
        getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .rolebindings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles',
    toValue(params),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                >['roles']['get']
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
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                >['roles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .roles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']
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
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                  >['roles']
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
                    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                  >['roles']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']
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
        getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .roles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/rolebindings'] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
  >[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.watch.rolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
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
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'rbac.authorization.k8s.io'
        ].v1.watch.rolebindings.get({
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

export function getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/roles'] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchRolesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
  >[0],
) {
  return {
    queryKey: getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisRbacAuthorizationK8sIoV1WatchRoles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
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
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch.roles.get({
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
