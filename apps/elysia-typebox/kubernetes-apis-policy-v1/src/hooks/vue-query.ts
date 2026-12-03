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

export function getApisPolicyV1IndexQueryKey() {
  return ['apis', '/apis/policy/v1/'] as const
}

export function getApisPolicyV1IndexQueryOptions(
  options?: Parameters<typeof client.apis.policy.v1.get>[0],
) {
  return {
    queryKey: getApisPolicyV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.policy.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisPolicyV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.policy.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apis.policy.v1.get>>, { error: null }>['data'],
          ReturnType<typeof getApisPolicyV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.policy.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisPolicyV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.policy.v1.get({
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

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(toValue(params))
        .poddisruptionbudgets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(toValue(params))
          .poddisruptionbudgets.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .poddisruptionbudgets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>) {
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
        .namespaces(toValue(params))
        .poddisruptionbudgets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsMutationOptions<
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

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(toValue(params))
        .poddisruptionbudgets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(toValue(params))
          .poddisruptionbudgets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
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
        .namespaces(toValue(params))
        .poddisruptionbudgets(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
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
        .namespaces(toValue(params))
        .poddisruptionbudgets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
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
        .namespaces(toValue(params))
        .poddisruptionbudgets(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameMutationOptions<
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

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/policy/v1/namespaces/{namespace}/poddisruptionbudgets/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.policy.v1
        .namespaces(toValue(params))
        .poddisruptionbudgets(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.policy.v1
          .namespaces(toValue(params))
          .poddisruptionbudgets(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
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
        .namespaces(toValue(params))
        .poddisruptionbudgets(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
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
        .namespaces(toValue(params))
        .poddisruptionbudgets(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusMutationOptions<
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

export function getApisPolicyV1PoddisruptionbudgetsQueryKey() {
  return ['apis', '/apis/policy/v1/poddisruptionbudgets'] as const
}

export function getApisPolicyV1PoddisruptionbudgetsQueryOptions(
  options?: Parameters<typeof client.apis.policy.v1.poddisruptionbudgets.get>[0],
) {
  return {
    queryKey: getApisPolicyV1PoddisruptionbudgetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.policy.v1.poddisruptionbudgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisPolicyV1Poddisruptionbudgets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.policy.v1.poddisruptionbudgets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisPolicyV1PoddisruptionbudgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.policy.v1.poddisruptionbudgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisPolicyV1PoddisruptionbudgetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.policy.v1.poddisruptionbudgets.get({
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

export function getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.watch.namespaces>[0]>,
) {
  return [
    'apis',
    '/apis/policy/v1/watch/namespaces/{namespace}/poddisruptionbudgets',
    toValue(params),
  ] as const
}

export function getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.policy.v1.watch
        .namespaces(toValue(params))
        .poddisruptionbudgets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgets<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.policy.v1.watch
          .namespaces(toValue(params))
          .poddisruptionbudgets.get({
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

export function getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']>[0]
  >,
) {
  return [
    'apis',
    '/apis/policy/v1/watch/namespaces/{namespace}/poddisruptionbudgets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.policy.v1.watch
        .namespaces(toValue(params))
        .poddisruptionbudgets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsName<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apis.policy.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.policy.v1.watch.namespaces>['poddisruptionbudgets']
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
        getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.policy.v1.watch
          .namespaces(toValue(params))
          .poddisruptionbudgets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisPolicyV1WatchPoddisruptionbudgetsQueryKey() {
  return ['apis', '/apis/policy/v1/watch/poddisruptionbudgets'] as const
}

export function getApisPolicyV1WatchPoddisruptionbudgetsQueryOptions(
  options?: Parameters<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>[0],
) {
  return {
    queryKey: getApisPolicyV1WatchPoddisruptionbudgetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.policy.v1.watch.poddisruptionbudgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisPolicyV1WatchPoddisruptionbudgets<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisPolicyV1WatchPoddisruptionbudgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.policy.v1.watch.poddisruptionbudgets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisPolicyV1WatchPoddisruptionbudgetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.policy.v1.watch.poddisruptionbudgets.get({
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
