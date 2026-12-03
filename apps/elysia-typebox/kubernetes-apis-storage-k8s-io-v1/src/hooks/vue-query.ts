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

export function getApisStorageK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/storage.k8s.io/v1/'] as const
}

export function getApisStorageK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.get({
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

export function getApisStorageK8sIoV1CsidriversQueryKey(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers', keyArgs] as const
}

export function getApisStorageK8sIoV1CsidriversQueryOptions(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1CsidriversQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.csidrivers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1Csidrivers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1CsidriversQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1CsidriversQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csidrivers.get({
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

export function getPostApisStorageK8sIoV1CsidriversMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers', 'POST'] as const
}

export function getPostApisStorageK8sIoV1CsidriversMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>[0]
      options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisStorageK8sIoV1CsidriversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.csidrivers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisStorageK8sIoV1Csidrivers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>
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
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']>[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['post']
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
  const mutationDefaults = getPostApisStorageK8sIoV1CsidriversMutationOptions<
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

export function getDeleteApisStorageK8sIoV1CsidriversMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1CsidriversMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>[0]
      options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1CsidriversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.csidrivers.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1Csidrivers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csidrivers']['delete']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1CsidriversMutationOptions<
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

export function getApisStorageK8sIoV1CsidriversNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
) {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers/{name}', toValue(params)] as const
}

export function getApisStorageK8sIoV1CsidriversNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1CsidriversNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csidrivers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1CsidriversName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1CsidriversNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1CsidriversNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csidrivers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStorageK8sIoV1CsidriversNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers/{name}', 'PUT'] as const
}

export function getPutApisStorageK8sIoV1CsidriversNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStorageK8sIoV1CsidriversNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csidrivers(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStorageK8sIoV1CsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['put']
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
  const mutationDefaults = getPutApisStorageK8sIoV1CsidriversNameMutationOptions<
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

export function getDeleteApisStorageK8sIoV1CsidriversNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers/{name}', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1CsidriversNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1CsidriversNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csidrivers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1CsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['delete']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1CsidriversNameMutationOptions<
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

export function getPatchApisStorageK8sIoV1CsidriversNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csidrivers/{name}', 'PATCH'] as const
}

export function getPatchApisStorageK8sIoV1CsidriversNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStorageK8sIoV1CsidriversNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csidrivers(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStorageK8sIoV1CsidriversName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csidrivers']>['patch']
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
  const mutationDefaults = getPatchApisStorageK8sIoV1CsidriversNameMutationOptions<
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

export function getApisStorageK8sIoV1CsinodesQueryKey(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/csinodes', keyArgs] as const
}

export function getApisStorageK8sIoV1CsinodesQueryOptions(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1CsinodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.csinodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1Csinodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1CsinodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1CsinodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csinodes.get({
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

export function getPostApisStorageK8sIoV1CsinodesMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes', 'POST'] as const
}

export function getPostApisStorageK8sIoV1CsinodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>[0]
      options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisStorageK8sIoV1CsinodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.csinodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisStorageK8sIoV1Csinodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']>[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csinodes']['post']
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
  const mutationDefaults = getPostApisStorageK8sIoV1CsinodesMutationOptions<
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

export function getDeleteApisStorageK8sIoV1CsinodesMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1CsinodesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>[0]
      options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1CsinodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.csinodes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1Csinodes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>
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
            Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']>[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['csinodes']['delete']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1CsinodesMutationOptions<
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

export function getApisStorageK8sIoV1CsinodesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
) {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}', toValue(params)] as const
}

export function getApisStorageK8sIoV1CsinodesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1CsinodesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csinodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1CsinodesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1CsinodesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1CsinodesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStorageK8sIoV1CsinodesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}', 'PUT'] as const
}

export function getPutApisStorageK8sIoV1CsinodesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStorageK8sIoV1CsinodesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csinodes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStorageK8sIoV1CsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['put']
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
  const mutationDefaults = getPutApisStorageK8sIoV1CsinodesNameMutationOptions<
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

export function getDeleteApisStorageK8sIoV1CsinodesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1CsinodesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1CsinodesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csinodes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1CsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['delete']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1CsinodesNameMutationOptions<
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

export function getPatchApisStorageK8sIoV1CsinodesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}', 'PATCH'] as const
}

export function getPatchApisStorageK8sIoV1CsinodesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStorageK8sIoV1CsinodesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csinodes(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStorageK8sIoV1CsinodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['patch']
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
  const mutationDefaults = getPatchApisStorageK8sIoV1CsinodesNameMutationOptions<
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

export function getApisStorageK8sIoV1CsinodesNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
) {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}/status', toValue(params)] as const
}

export function getApisStorageK8sIoV1CsinodesNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1CsinodesNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csinodes(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1CsinodesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['csinodes']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['csinodes']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1CsinodesNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1CsinodesNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .csinodes(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStorageK8sIoV1CsinodesNameStatusMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}/status', 'PUT'] as const
}

export function getPutApisStorageK8sIoV1CsinodesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStorageK8sIoV1CsinodesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csinodes(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStorageK8sIoV1CsinodesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['csinodes']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['put']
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
  const mutationDefaults = getPutApisStorageK8sIoV1CsinodesNameStatusMutationOptions<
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

export function getPatchApisStorageK8sIoV1CsinodesNameStatusMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csinodes/{name}/status', 'PATCH'] as const
}

export function getPatchApisStorageK8sIoV1CsinodesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStorageK8sIoV1CsinodesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .csinodes(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStorageK8sIoV1CsinodesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.apis)['storage.k8s.io']['v1']['csinodes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['csinodes']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['csinodes']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['csinodes']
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
  const mutationDefaults = getPatchApisStorageK8sIoV1CsinodesNameStatusMutationOptions<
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

export function getApisStorageK8sIoV1CsistoragecapacitiesQueryKey() {
  return ['apis', '/apis/storage.k8s.io/v1/csistoragecapacities'] as const
}

export function getApisStorageK8sIoV1CsistoragecapacitiesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']
  >[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1CsistoragecapacitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.csistoragecapacities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1Csistoragecapacities<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']>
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
                (typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1CsistoragecapacitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['csistoragecapacities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1CsistoragecapacitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.csistoragecapacities.get({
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

export function getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
    >['csistoragecapacities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
    >['csistoragecapacities']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .namespaces(toValue(params))
        .csistoragecapacities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']['get']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
      >['csistoragecapacities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(toValue(params))
          .csistoragecapacities.get({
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

export function getPostApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesMutationKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
    'POST',
  ] as const
}

export function getPostApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .namespaces(toValue(params))
        .csistoragecapacities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']['post']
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
    getPostApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesMutationOptions<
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

export function getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesMutationKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities',
    'DELETE',
  ] as const
}

export function getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .namespaces(toValue(params))
        .csistoragecapacities.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacities<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
              >['csistoragecapacities']['delete']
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
    getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesMutationOptions<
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

export function getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .namespaces(toValue(params))
        .csistoragecapacities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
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
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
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
                    (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                  >['csistoragecapacities']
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
                    (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                  >['csistoragecapacities']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
        >['csistoragecapacities']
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
        getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .namespaces(toValue(params))
          .csistoragecapacities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
    'PUT',
  ] as const
}

export function getPutApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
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
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .namespaces(toValue(params))
        .csistoragecapacities(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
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
                    (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                  >['csistoragecapacities']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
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
    getPutApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationOptions<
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

export function getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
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
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .namespaces(toValue(params))
        .csistoragecapacities(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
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
                    (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                  >['csistoragecapacities']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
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
    getDeleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationOptions<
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

export function getPatchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationKey() {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/namespaces/{namespace}/csistoragecapacities/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
            >['csistoragecapacities']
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
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .namespaces(toValue(params))
        .csistoragecapacities(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
          >['csistoragecapacities']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['namespaces']>['csistoragecapacities']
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
                    (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                  >['csistoragecapacities']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['namespaces']
                >['csistoragecapacities']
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
    getPatchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameMutationOptions<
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

export function getApisStorageK8sIoV1StorageclassesQueryKey(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses', keyArgs] as const
}

export function getApisStorageK8sIoV1StorageclassesQueryOptions(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1StorageclassesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.storageclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1Storageclasses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1StorageclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1StorageclassesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.storageclasses.get({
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

export function getPostApisStorageK8sIoV1StorageclassesMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses', 'POST'] as const
}

export function getPostApisStorageK8sIoV1StorageclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisStorageK8sIoV1StorageclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.storageclasses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisStorageK8sIoV1Storageclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['post']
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
  const mutationDefaults = getPostApisStorageK8sIoV1StorageclassesMutationOptions<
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

export function getDeleteApisStorageK8sIoV1StorageclassesMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1StorageclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1StorageclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.storageclasses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1Storageclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['storageclasses']['delete']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1StorageclassesMutationOptions<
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

export function getApisStorageK8sIoV1StorageclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
) {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses/{name}', toValue(params)] as const
}

export function getApisStorageK8sIoV1StorageclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1StorageclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .storageclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1StorageclassesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1StorageclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1StorageclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .storageclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStorageK8sIoV1StorageclassesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses/{name}', 'PUT'] as const
}

export function getPutApisStorageK8sIoV1StorageclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStorageK8sIoV1StorageclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .storageclasses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStorageK8sIoV1StorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['put']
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
  const mutationDefaults = getPutApisStorageK8sIoV1StorageclassesNameMutationOptions<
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

export function getDeleteApisStorageK8sIoV1StorageclassesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses/{name}', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1StorageclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1StorageclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .storageclasses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1StorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['delete']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1StorageclassesNameMutationOptions<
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

export function getPatchApisStorageK8sIoV1StorageclassesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/storageclasses/{name}', 'PATCH'] as const
}

export function getPatchApisStorageK8sIoV1StorageclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStorageK8sIoV1StorageclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .storageclasses(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStorageK8sIoV1StorageclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['storageclasses']>['patch']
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
  const mutationDefaults = getPatchApisStorageK8sIoV1StorageclassesNameMutationOptions<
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

export function getApisStorageK8sIoV1VolumeattachmentsQueryKey(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments', keyArgs] as const
}

export function getApisStorageK8sIoV1VolumeattachmentsQueryOptions(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1VolumeattachmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattachments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1Volumeattachments<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1VolumeattachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1VolumeattachmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattachments.get({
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

export function getPostApisStorageK8sIoV1VolumeattachmentsMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments', 'POST'] as const
}

export function getPostApisStorageK8sIoV1VolumeattachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisStorageK8sIoV1VolumeattachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattachments.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisStorageK8sIoV1Volumeattachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['post']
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
  const mutationDefaults = getPostApisStorageK8sIoV1VolumeattachmentsMutationOptions<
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

export function getDeleteApisStorageK8sIoV1VolumeattachmentsMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1VolumeattachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1VolumeattachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattachments.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1Volumeattachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']>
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']['delete']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1VolumeattachmentsMutationOptions<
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

export function getApisStorageK8sIoV1VolumeattachmentsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
) {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}', toValue(params)] as const
}

export function getApisStorageK8sIoV1VolumeattachmentsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1VolumeattachmentsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattachments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1VolumeattachmentsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1VolumeattachmentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1VolumeattachmentsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStorageK8sIoV1VolumeattachmentsNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}', 'PUT'] as const
}

export function getPutApisStorageK8sIoV1VolumeattachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStorageK8sIoV1VolumeattachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattachments(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStorageK8sIoV1VolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['put']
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
  const mutationDefaults = getPutApisStorageK8sIoV1VolumeattachmentsNameMutationOptions<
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

export function getDeleteApisStorageK8sIoV1VolumeattachmentsNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1VolumeattachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1VolumeattachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattachments(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1VolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1VolumeattachmentsNameMutationOptions<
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

export function getPatchApisStorageK8sIoV1VolumeattachmentsNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}', 'PATCH'] as const
}

export function getPatchApisStorageK8sIoV1VolumeattachmentsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStorageK8sIoV1VolumeattachmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattachments(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStorageK8sIoV1VolumeattachmentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['patch']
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
  const mutationDefaults = getPatchApisStorageK8sIoV1VolumeattachmentsNameMutationOptions<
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

export function getApisStorageK8sIoV1VolumeattachmentsNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/volumeattachments/{name}/status',
    toValue(params),
  ] as const
}

export function getApisStorageK8sIoV1VolumeattachmentsNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1VolumeattachmentsNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattachments(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1VolumeattachmentsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1VolumeattachmentsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1VolumeattachmentsNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattachments(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStorageK8sIoV1VolumeattachmentsNameStatusMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}/status', 'PUT'] as const
}

export function getPutApisStorageK8sIoV1VolumeattachmentsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStorageK8sIoV1VolumeattachmentsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattachments(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStorageK8sIoV1VolumeattachmentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
  const mutationDefaults = getPutApisStorageK8sIoV1VolumeattachmentsNameStatusMutationOptions<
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

export function getPatchApisStorageK8sIoV1VolumeattachmentsNameStatusMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattachments/{name}/status', 'PATCH'] as const
}

export function getPatchApisStorageK8sIoV1VolumeattachmentsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStorageK8sIoV1VolumeattachmentsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattachments(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStorageK8sIoV1VolumeattachmentsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattachments']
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
  const mutationDefaults = getPatchApisStorageK8sIoV1VolumeattachmentsNameStatusMutationOptions<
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

export function getApisStorageK8sIoV1VolumeattributesclassesQueryKey(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses', keyArgs] as const
}

export function getApisStorageK8sIoV1VolumeattributesclassesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']
  >[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1VolumeattributesclassesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattributesclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1Volumeattributesclasses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']>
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1VolumeattributesclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1VolumeattributesclassesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattributesclasses.get({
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

export function getPostApisStorageK8sIoV1VolumeattributesclassesMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses', 'POST'] as const
}

export function getPostApisStorageK8sIoV1VolumeattributesclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisStorageK8sIoV1VolumeattributesclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattributesclasses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisStorageK8sIoV1Volumeattributesclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']>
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['post']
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
  const mutationDefaults = getPostApisStorageK8sIoV1VolumeattributesclassesMutationOptions<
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

export function getDeleteApisStorageK8sIoV1VolumeattributesclassesMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1VolumeattributesclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1VolumeattributesclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.volumeattributesclasses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1Volumeattributesclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']>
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
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']['delete']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1VolumeattributesclassesMutationOptions<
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

export function getApisStorageK8sIoV1VolumeattributesclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}',
    toValue(params),
  ] as const
}

export function getApisStorageK8sIoV1VolumeattributesclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1VolumeattributesclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattributesclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1VolumeattributesclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1VolumeattributesclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1VolumeattributesclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1
          .volumeattributesclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStorageK8sIoV1VolumeattributesclassesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}', 'PUT'] as const
}

export function getPutApisStorageK8sIoV1VolumeattributesclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStorageK8sIoV1VolumeattributesclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattributesclasses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStorageK8sIoV1VolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
  const mutationDefaults = getPutApisStorageK8sIoV1VolumeattributesclassesNameMutationOptions<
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

export function getDeleteApisStorageK8sIoV1VolumeattributesclassesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}', 'DELETE'] as const
}

export function getDeleteApisStorageK8sIoV1VolumeattributesclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStorageK8sIoV1VolumeattributesclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattributesclasses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStorageK8sIoV1VolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
  const mutationDefaults = getDeleteApisStorageK8sIoV1VolumeattributesclassesNameMutationOptions<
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

export function getPatchApisStorageK8sIoV1VolumeattributesclassesNameMutationKey() {
  return ['apis', '/apis/storage.k8s.io/v1/volumeattributesclasses/{name}', 'PATCH'] as const
}

export function getPatchApisStorageK8sIoV1VolumeattributesclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStorageK8sIoV1VolumeattributesclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1
        .volumeattributesclasses(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStorageK8sIoV1VolumeattributesclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['volumeattributesclasses']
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
  const mutationDefaults = getPatchApisStorageK8sIoV1VolumeattributesclassesNameMutationOptions<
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

export function getApisStorageK8sIoV1WatchCsidriversQueryKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csidrivers'] as const
}

export function getApisStorageK8sIoV1WatchCsidriversQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']
  >[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1WatchCsidriversQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch.csidrivers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchCsidrivers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchCsidriversQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1WatchCsidriversQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch.csidrivers.get({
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

export function getApisStorageK8sIoV1WatchCsidriversNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>[0]
  >,
) {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csidrivers/{name}', toValue(params)] as const
}

export function getApisStorageK8sIoV1WatchCsidriversNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1WatchCsidriversNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch
        .csidrivers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchCsidriversName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchCsidriversNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csidrivers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1WatchCsidriversNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .csidrivers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisStorageK8sIoV1WatchCsinodesQueryKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csinodes'] as const
}

export function getApisStorageK8sIoV1WatchCsinodesQueryOptions(
  options?: Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1WatchCsinodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch.csinodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchCsinodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>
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
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchCsinodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1WatchCsinodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch.csinodes.get({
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

export function getApisStorageK8sIoV1WatchCsinodesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>[0]
  >,
) {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csinodes/{name}', toValue(params)] as const
}

export function getApisStorageK8sIoV1WatchCsinodesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1WatchCsinodesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch
        .csinodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchCsinodesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchCsinodesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['csinodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1WatchCsinodesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .csinodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisStorageK8sIoV1WatchCsistoragecapacitiesQueryKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/csistoragecapacities'] as const
}

export function getApisStorageK8sIoV1WatchCsistoragecapacitiesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
  >[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1WatchCsistoragecapacitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch.csistoragecapacities.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchCsistoragecapacities<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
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
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchCsistoragecapacitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['csistoragecapacities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1WatchCsistoragecapacitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'storage.k8s.io'
        ].v1.watch.csistoragecapacities.get({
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

export function getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/watch/namespaces/{namespace}/csistoragecapacities',
    toValue(params),
  ] as const
}

export function getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
    >['csistoragecapacities']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .csistoragecapacities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacities<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
        >['csistoragecapacities']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
        >['csistoragecapacities']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
                >['csistoragecapacities']['get']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
                >['csistoragecapacities']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
      >['csistoragecapacities']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .csistoragecapacities.get({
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

export function getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
      >['csistoragecapacities']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/watch/namespaces/{namespace}/csistoragecapacities/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
      >['csistoragecapacities']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
      >['csistoragecapacities']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .csistoragecapacities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
          >['csistoragecapacities']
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
            (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
          >['csistoragecapacities']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
      >['csistoragecapacities']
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
                    (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
                  >['csistoragecapacities']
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
                    (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
                  >['csistoragecapacities']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['namespaces']
        >['csistoragecapacities']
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
        getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .csistoragecapacities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisStorageK8sIoV1WatchStorageclassesQueryKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/storageclasses'] as const
}

export function getApisStorageK8sIoV1WatchStorageclassesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']
  >[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1WatchStorageclassesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch.storageclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchStorageclasses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']>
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
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchStorageclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1WatchStorageclassesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch.storageclasses.get({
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

export function getApisStorageK8sIoV1WatchStorageclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>[0]
  >,
) {
  return ['apis', '/apis/storage.k8s.io/v1/watch/storageclasses/{name}', toValue(params)] as const
}

export function getApisStorageK8sIoV1WatchStorageclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1WatchStorageclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch
        .storageclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchStorageclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchStorageclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['storageclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1WatchStorageclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .storageclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisStorageK8sIoV1WatchVolumeattachmentsQueryKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/volumeattachments'] as const
}

export function getApisStorageK8sIoV1WatchVolumeattachmentsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
  >[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1WatchVolumeattachmentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch.volumeattachments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchVolumeattachments<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']>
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
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchVolumeattachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1WatchVolumeattachmentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch.volumeattachments.get({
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

export function getApisStorageK8sIoV1WatchVolumeattachmentsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>[0]
  >,
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/watch/volumeattachments/{name}',
    toValue(params),
  ] as const
}

export function getApisStorageK8sIoV1WatchVolumeattachmentsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1WatchVolumeattachmentsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch
        .volumeattachments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchVolumeattachmentsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchVolumeattachmentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattachments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisStorageK8sIoV1WatchVolumeattachmentsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .volumeattachments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisStorageK8sIoV1WatchVolumeattributesclassesQueryKey() {
  return ['apis', '/apis/storage.k8s.io/v1/watch/volumeattributesclasses'] as const
}

export function getApisStorageK8sIoV1WatchVolumeattributesclassesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
  >[0],
) {
  return {
    queryKey: getApisStorageK8sIoV1WatchVolumeattributesclassesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'storage.k8s.io'
      ].v1.watch.volumeattributesclasses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchVolumeattributesclasses<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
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
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchVolumeattributesclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStorageK8sIoV1WatchVolumeattributesclassesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'storage.k8s.io'
        ].v1.watch.volumeattributesclasses.get({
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

export function getApisStorageK8sIoV1WatchVolumeattributesclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']>[0]
  >,
) {
  return [
    'apis',
    '/apis/storage.k8s.io/v1/watch/volumeattributesclasses/{name}',
    toValue(params),
  ] as const
}

export function getApisStorageK8sIoV1WatchVolumeattributesclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisStorageK8sIoV1WatchVolumeattributesclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storage.k8s.io'].v1.watch
        .volumeattributesclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStorageK8sIoV1WatchVolumeattributesclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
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
                  (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStorageK8sIoV1WatchVolumeattributesclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storage.k8s.io']['v1']['watch']['volumeattributesclasses']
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
        getApisStorageK8sIoV1WatchVolumeattributesclassesNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storage.k8s.io'].v1.watch
          .volumeattributesclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
