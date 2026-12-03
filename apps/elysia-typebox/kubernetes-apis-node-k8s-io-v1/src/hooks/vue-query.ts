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

export function getApisNodeK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/node.k8s.io/v1/'] as const
}

export function getApisNodeK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisNodeK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['node.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNodeK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNodeK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNodeK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['node.k8s.io'].v1.get({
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

export function getApisNodeK8sIoV1RuntimeclassesQueryKey(
  options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses', keyArgs] as const
}

export function getApisNodeK8sIoV1RuntimeclassesQueryOptions(
  options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>[0],
) {
  return {
    queryKey: getApisNodeK8sIoV1RuntimeclassesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['node.k8s.io'].v1.runtimeclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNodeK8sIoV1Runtimeclasses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNodeK8sIoV1RuntimeclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNodeK8sIoV1RuntimeclassesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['node.k8s.io'].v1.runtimeclasses.get({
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

export function getPostApisNodeK8sIoV1RuntimeclassesMutationKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses', 'POST'] as const
}

export function getPostApisNodeK8sIoV1RuntimeclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>[0]
      options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNodeK8sIoV1RuntimeclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['node.k8s.io'].v1.runtimeclasses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNodeK8sIoV1Runtimeclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>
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
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']>[0]
            options?: Parameters<
              (typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['post']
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
  const mutationDefaults = getPostApisNodeK8sIoV1RuntimeclassesMutationOptions<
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

export function getDeleteApisNodeK8sIoV1RuntimeclassesMutationKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses', 'DELETE'] as const
}

export function getDeleteApisNodeK8sIoV1RuntimeclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>[0]
      options?: Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNodeK8sIoV1RuntimeclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['node.k8s.io'].v1.runtimeclasses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNodeK8sIoV1Runtimeclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>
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
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']['delete']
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
  const mutationDefaults = getDeleteApisNodeK8sIoV1RuntimeclassesMutationOptions<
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

export function getApisNodeK8sIoV1RuntimeclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
) {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses/{name}', toValue(params)] as const
}

export function getApisNodeK8sIoV1RuntimeclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNodeK8sIoV1RuntimeclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['node.k8s.io'].v1
        .runtimeclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNodeK8sIoV1RuntimeclassesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNodeK8sIoV1RuntimeclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNodeK8sIoV1RuntimeclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['node.k8s.io'].v1
          .runtimeclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisNodeK8sIoV1RuntimeclassesNameMutationKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses/{name}', 'PUT'] as const
}

export function getPutApisNodeK8sIoV1RuntimeclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNodeK8sIoV1RuntimeclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['node.k8s.io'].v1
        .runtimeclasses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNodeK8sIoV1RuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['put']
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
  const mutationDefaults = getPutApisNodeK8sIoV1RuntimeclassesNameMutationOptions<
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

export function getDeleteApisNodeK8sIoV1RuntimeclassesNameMutationKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses/{name}', 'DELETE'] as const
}

export function getDeleteApisNodeK8sIoV1RuntimeclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNodeK8sIoV1RuntimeclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['node.k8s.io'].v1
        .runtimeclasses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNodeK8sIoV1RuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['delete']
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
  const mutationDefaults = getDeleteApisNodeK8sIoV1RuntimeclassesNameMutationOptions<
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

export function getPatchApisNodeK8sIoV1RuntimeclassesNameMutationKey() {
  return ['apis', '/apis/node.k8s.io/v1/runtimeclasses/{name}', 'PATCH'] as const
}

export function getPatchApisNodeK8sIoV1RuntimeclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNodeK8sIoV1RuntimeclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['node.k8s.io'].v1
        .runtimeclasses(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNodeK8sIoV1RuntimeclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['node.k8s.io']['v1']['runtimeclasses']>['patch']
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
  const mutationDefaults = getPatchApisNodeK8sIoV1RuntimeclassesNameMutationOptions<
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

export function getApisNodeK8sIoV1WatchRuntimeclassesQueryKey() {
  return ['apis', '/apis/node.k8s.io/v1/watch/runtimeclasses'] as const
}

export function getApisNodeK8sIoV1WatchRuntimeclassesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']
  >[0],
) {
  return {
    queryKey: getApisNodeK8sIoV1WatchRuntimeclassesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['node.k8s.io'].v1.watch.runtimeclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNodeK8sIoV1WatchRuntimeclasses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']>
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
                (typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNodeK8sIoV1WatchRuntimeclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNodeK8sIoV1WatchRuntimeclassesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['node.k8s.io'].v1.watch.runtimeclasses.get({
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

export function getApisNodeK8sIoV1WatchRuntimeclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>[0]
  >,
) {
  return ['apis', '/apis/node.k8s.io/v1/watch/runtimeclasses/{name}', toValue(params)] as const
}

export function getApisNodeK8sIoV1WatchRuntimeclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNodeK8sIoV1WatchRuntimeclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['node.k8s.io'].v1.watch
        .runtimeclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNodeK8sIoV1WatchRuntimeclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']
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
                  (typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNodeK8sIoV1WatchRuntimeclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['node.k8s.io']['v1']['watch']['runtimeclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNodeK8sIoV1WatchRuntimeclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['node.k8s.io'].v1.watch
          .runtimeclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
