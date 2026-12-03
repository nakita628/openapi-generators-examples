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

export function getApisNetworkingK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/'] as const
}

export function getApisNetworkingK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.get({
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

export function getApisNetworkingK8sIoV1IngressclassesQueryKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', keyArgs] as const
}

export function getApisNetworkingK8sIoV1IngressclassesQueryOptions(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1IngressclassesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1Ingressclasses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1IngressclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1IngressclassesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.get({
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

export function getPostApisNetworkingK8sIoV1IngressclassesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', 'POST'] as const
}

export function getPostApisNetworkingK8sIoV1IngressclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1IngressclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1Ingressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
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
  const mutationDefaults = getPostApisNetworkingK8sIoV1IngressclassesMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1IngressclassesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1IngressclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1IngressclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1Ingressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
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
                (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1IngressclassesMutationOptions<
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

export function getApisNetworkingK8sIoV1IngressclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
) {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', toValue(params)] as const
}

export function getApisNetworkingK8sIoV1IngressclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNetworkingK8sIoV1IngressclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ingressclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1IngressclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1IngressclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNetworkingK8sIoV1IngressclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ingressclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1IngressclassesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'PUT'] as const
}

export function getPutApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1IngressclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ingressclasses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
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
  const mutationDefaults = getPutApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1IngressclassesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1IngressclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ingressclasses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1IngressclassesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'PATCH'] as const
}

export function getPatchApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1IngressclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ingressclasses(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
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
  const mutationDefaults = getPatchApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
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

export function getApisNetworkingK8sIoV1IngressesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingresses'] as const
}

export function getApisNetworkingK8sIoV1IngressesQueryOptions(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1IngressesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ingresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1Ingresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1IngressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1IngressesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.ingresses.get({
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

export function getApisNetworkingK8sIoV1IpaddressesQueryKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', keyArgs] as const
}

export function getApisNetworkingK8sIoV1IpaddressesQueryOptions(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1IpaddressesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1Ipaddresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1IpaddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1IpaddressesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.get({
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

export function getPostApisNetworkingK8sIoV1IpaddressesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', 'POST'] as const
}

export function getPostApisNetworkingK8sIoV1IpaddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1IpaddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1Ipaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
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
  const mutationDefaults = getPostApisNetworkingK8sIoV1IpaddressesMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1IpaddressesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1IpaddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1IpaddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1Ipaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1IpaddressesMutationOptions<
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

export function getApisNetworkingK8sIoV1IpaddressesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
) {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', toValue(params)] as const
}

export function getApisNetworkingK8sIoV1IpaddressesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNetworkingK8sIoV1IpaddressesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ipaddresses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1IpaddressesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1IpaddressesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNetworkingK8sIoV1IpaddressesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .ipaddresses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1IpaddressesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'PUT'] as const
}

export function getPutApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1IpaddressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ipaddresses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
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
  const mutationDefaults = getPutApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1IpaddressesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1IpaddressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ipaddresses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1IpaddressesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'PATCH'] as const
}

export function getPatchApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1IpaddressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ipaddresses(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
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
  const mutationDefaults = getPatchApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']['get']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(toValue(params))
          .ingresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses', 'POST'] as const
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['post']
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
  const mutationDefaults = getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['delete']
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
    getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
        getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(toValue(params))
          .ingresses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'PUT',
  ] as const
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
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
    getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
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
    getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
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
    getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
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
                  ReturnType<
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
        getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(toValue(params))
          .ingresses(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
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
    getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .ingresses(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['ingresses']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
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
    getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
    >['networkpolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
    >['networkpolicies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .networkpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']['get']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(toValue(params))
          .networkpolicies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    'POST',
  ] as const
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .networkpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['post']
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
    getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    'DELETE',
  ] as const
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .networkpolicies.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['delete']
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
    getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .networkpolicies(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['networkpolicies']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['networkpolicies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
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
        getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .namespaces(toValue(params))
          .networkpolicies(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'PUT',
  ] as const
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .networkpolicies(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['networkpolicies']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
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
    getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .networkpolicies(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['networkpolicies']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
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
    getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(toValue(params))
        .networkpolicies(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                  >['networkpolicies']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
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
    getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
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

export function getApisNetworkingK8sIoV1NetworkpoliciesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/networkpolicies'] as const
}

export function getApisNetworkingK8sIoV1NetworkpoliciesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']
  >[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1NetworkpoliciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.networkpolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1Networkpolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1NetworkpoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1NetworkpoliciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.networkpolicies.get({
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

export function getApisNetworkingK8sIoV1ServicecidrsQueryKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', keyArgs] as const
}

export function getApisNetworkingK8sIoV1ServicecidrsQueryOptions(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1ServicecidrsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1Servicecidrs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1ServicecidrsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.get({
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

export function getPostApisNetworkingK8sIoV1ServicecidrsMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', 'POST'] as const
}

export function getPostApisNetworkingK8sIoV1ServicecidrsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1ServicecidrsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1Servicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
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
  const mutationDefaults = getPostApisNetworkingK8sIoV1ServicecidrsMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1ServicecidrsMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1ServicecidrsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1ServicecidrsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1Servicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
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
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1ServicecidrsMutationOptions<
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

export function getApisNetworkingK8sIoV1ServicecidrsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
) {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', toValue(params)] as const
}

export function getApisNetworkingK8sIoV1ServicecidrsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNetworkingK8sIoV1ServicecidrsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1ServicecidrsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNetworkingK8sIoV1ServicecidrsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'PUT'] as const
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1ServicecidrsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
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
  const mutationDefaults = getPutApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1ServicecidrsNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1ServicecidrsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'PATCH'] as const
}

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1ServicecidrsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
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
  const mutationDefaults = getPatchApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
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

export function getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
) {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', toValue(params)] as const
}

export function getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1
          .servicecidrs(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameStatusMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', 'PUT'] as const
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1ServicecidrsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
  const mutationDefaults = getPutApisNetworkingK8sIoV1ServicecidrsNameStatusMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', 'PATCH'] as const
}

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
  const mutationDefaults = getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusMutationOptions<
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

export function getApisNetworkingK8sIoV1WatchIngressclassesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ingressclasses'] as const
}

export function getApisNetworkingK8sIoV1WatchIngressclassesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
  >[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1WatchIngressclassesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ingressclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchIngressclasses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1WatchIngressclassesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ingressclasses.get({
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

export function getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0]
  >,
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/ingressclasses/{name}',
    toValue(params),
  ] as const
}

export function getApisNetworkingK8sIoV1WatchIngressclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .ingressclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchIngressclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .ingressclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchIngressesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ingresses'] as const
}

export function getApisNetworkingK8sIoV1WatchIngressesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
  >[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1WatchIngressesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ingresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchIngresses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1WatchIngressesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ingresses.get({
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

export function getApisNetworkingK8sIoV1WatchIpaddressesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ipaddresses'] as const
}

export function getApisNetworkingK8sIoV1WatchIpaddressesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
  >[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1WatchIpaddressesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ipaddresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchIpaddresses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchIpaddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1WatchIpaddressesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ipaddresses.get({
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

export function getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0]
  >,
) {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ipaddresses/{name}', toValue(params)] as const
}

export function getApisNetworkingK8sIoV1WatchIpaddressesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .ipaddresses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchIpaddressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .ipaddresses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/ingresses',
    toValue(params),
  ] as const
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['ingresses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .ingresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchNamespacesNamespaceIngresses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                >['ingresses']['get']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                >['ingresses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .ingresses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/ingresses/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .ingresses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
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
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                  >['ingresses']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                  >['ingresses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']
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
        getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .ingresses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/networkpolicies',
    toValue(params),
  ] as const
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .networkpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                >['networkpolicies']['get']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                >['networkpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .networkpolicies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/networkpolicies/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .networkpolicies(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                  >['networkpolicies']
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
                    (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                  >['networkpolicies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']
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
        getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .networkpolicies(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/networkpolicies'] as const
}

export function getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
  >[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.networkpolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch.networkpolicies.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchServicecidrsQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/servicecidrs'] as const
}

export function getApisNetworkingK8sIoV1WatchServicecidrsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
  >[0],
) {
  return {
    queryKey: getApisNetworkingK8sIoV1WatchServicecidrsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.servicecidrs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchServicecidrs<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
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
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchServicecidrsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisNetworkingK8sIoV1WatchServicecidrsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch.servicecidrs.get({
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

export function getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0]
  >,
) {
  return ['apis', '/apis/networking.k8s.io/v1/watch/servicecidrs/{name}', toValue(params)] as const
}

export function getApisNetworkingK8sIoV1WatchServicecidrsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .servicecidrs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisNetworkingK8sIoV1WatchServicecidrsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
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
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['networking.k8s.io'].v1.watch
          .servicecidrs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
