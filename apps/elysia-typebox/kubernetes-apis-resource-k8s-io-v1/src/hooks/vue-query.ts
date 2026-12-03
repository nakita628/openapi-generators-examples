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

export function getApisResourceK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/resource.k8s.io/v1/'] as const
}

export function getApisResourceK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.get({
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

export function getApisResourceK8sIoV1DeviceclassesQueryKey(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses', keyArgs] as const
}

export function getApisResourceK8sIoV1DeviceclassesQueryOptions(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1DeviceclassesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.deviceclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1Deviceclasses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1DeviceclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1DeviceclassesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.deviceclasses.get({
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

export function getPostApisResourceK8sIoV1DeviceclassesMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses', 'POST'] as const
}

export function getPostApisResourceK8sIoV1DeviceclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisResourceK8sIoV1DeviceclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.deviceclasses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisResourceK8sIoV1Deviceclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['post']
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
  const mutationDefaults = getPostApisResourceK8sIoV1DeviceclassesMutationOptions<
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

export function getDeleteApisResourceK8sIoV1DeviceclassesMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses', 'DELETE'] as const
}

export function getDeleteApisResourceK8sIoV1DeviceclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1DeviceclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.deviceclasses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1Deviceclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']['delete']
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
  const mutationDefaults = getDeleteApisResourceK8sIoV1DeviceclassesMutationOptions<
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

export function getApisResourceK8sIoV1DeviceclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
) {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses/{name}', toValue(params)] as const
}

export function getApisResourceK8sIoV1DeviceclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisResourceK8sIoV1DeviceclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .deviceclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1DeviceclassesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1DeviceclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisResourceK8sIoV1DeviceclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .deviceclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisResourceK8sIoV1DeviceclassesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses/{name}', 'PUT'] as const
}

export function getPutApisResourceK8sIoV1DeviceclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisResourceK8sIoV1DeviceclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .deviceclasses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisResourceK8sIoV1DeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['put']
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
  const mutationDefaults = getPutApisResourceK8sIoV1DeviceclassesNameMutationOptions<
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

export function getDeleteApisResourceK8sIoV1DeviceclassesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses/{name}', 'DELETE'] as const
}

export function getDeleteApisResourceK8sIoV1DeviceclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1DeviceclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .deviceclasses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1DeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['delete']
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
  const mutationDefaults = getDeleteApisResourceK8sIoV1DeviceclassesNameMutationOptions<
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

export function getPatchApisResourceK8sIoV1DeviceclassesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/deviceclasses/{name}', 'PATCH'] as const
}

export function getPatchApisResourceK8sIoV1DeviceclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisResourceK8sIoV1DeviceclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .deviceclasses(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisResourceK8sIoV1DeviceclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['deviceclasses']>['patch']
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
  const mutationDefaults = getPatchApisResourceK8sIoV1DeviceclassesNameMutationOptions<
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

export function getApisResourceK8sIoV1DevicetaintrulesQueryKey(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules', keyArgs] as const
}

export function getApisResourceK8sIoV1DevicetaintrulesQueryOptions(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1DevicetaintrulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.devicetaintrules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1Devicetaintrules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1DevicetaintrulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1DevicetaintrulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.devicetaintrules.get({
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

export function getPostApisResourceK8sIoV1DevicetaintrulesMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules', 'POST'] as const
}

export function getPostApisResourceK8sIoV1DevicetaintrulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisResourceK8sIoV1DevicetaintrulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.devicetaintrules.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisResourceK8sIoV1Devicetaintrules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['post']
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
  const mutationDefaults = getPostApisResourceK8sIoV1DevicetaintrulesMutationOptions<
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

export function getDeleteApisResourceK8sIoV1DevicetaintrulesMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules', 'DELETE'] as const
}

export function getDeleteApisResourceK8sIoV1DevicetaintrulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1DevicetaintrulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.devicetaintrules.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1Devicetaintrules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']>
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
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']['delete']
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
  const mutationDefaults = getDeleteApisResourceK8sIoV1DevicetaintrulesMutationOptions<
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

export function getApisResourceK8sIoV1DevicetaintrulesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
) {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}', toValue(params)] as const
}

export function getApisResourceK8sIoV1DevicetaintrulesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisResourceK8sIoV1DevicetaintrulesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .devicetaintrules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1DevicetaintrulesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1DevicetaintrulesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisResourceK8sIoV1DevicetaintrulesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisResourceK8sIoV1DevicetaintrulesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}', 'PUT'] as const
}

export function getPutApisResourceK8sIoV1DevicetaintrulesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisResourceK8sIoV1DevicetaintrulesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .devicetaintrules(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisResourceK8sIoV1DevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['put']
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
  const mutationDefaults = getPutApisResourceK8sIoV1DevicetaintrulesNameMutationOptions<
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

export function getDeleteApisResourceK8sIoV1DevicetaintrulesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}', 'DELETE'] as const
}

export function getDeleteApisResourceK8sIoV1DevicetaintrulesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1DevicetaintrulesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .devicetaintrules(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1DevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
  const mutationDefaults = getDeleteApisResourceK8sIoV1DevicetaintrulesNameMutationOptions<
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

export function getPatchApisResourceK8sIoV1DevicetaintrulesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}', 'PATCH'] as const
}

export function getPatchApisResourceK8sIoV1DevicetaintrulesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisResourceK8sIoV1DevicetaintrulesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .devicetaintrules(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisResourceK8sIoV1DevicetaintrulesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['patch']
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
  const mutationDefaults = getPatchApisResourceK8sIoV1DevicetaintrulesNameMutationOptions<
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

export function getApisResourceK8sIoV1DevicetaintrulesNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status',
    toValue(params),
  ] as const
}

export function getApisResourceK8sIoV1DevicetaintrulesNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisResourceK8sIoV1DevicetaintrulesNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .devicetaintrules(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1DevicetaintrulesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1DevicetaintrulesNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisResourceK8sIoV1DevicetaintrulesNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .devicetaintrules(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisResourceK8sIoV1DevicetaintrulesNameStatusMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status', 'PUT'] as const
}

export function getPutApisResourceK8sIoV1DevicetaintrulesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisResourceK8sIoV1DevicetaintrulesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .devicetaintrules(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisResourceK8sIoV1DevicetaintrulesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
  const mutationDefaults = getPutApisResourceK8sIoV1DevicetaintrulesNameStatusMutationOptions<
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

export function getPatchApisResourceK8sIoV1DevicetaintrulesNameStatusMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/devicetaintrules/{name}/status', 'PATCH'] as const
}

export function getPatchApisResourceK8sIoV1DevicetaintrulesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisResourceK8sIoV1DevicetaintrulesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .devicetaintrules(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisResourceK8sIoV1DevicetaintrulesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['devicetaintrules']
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
  const mutationDefaults = getPatchApisResourceK8sIoV1DevicetaintrulesNameStatusMutationOptions<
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

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1NamespacesNamespaceResourceclaims<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']['get']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaims']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(toValue(params))
          .resourceclaims.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimsMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims', 'POST'] as const
}

export function getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisResourceK8sIoV1NamespacesNamespaceResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']['post']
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
    getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimsMutationOptions<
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

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims',
    'DELETE',
  ] as const
}

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaims']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaims']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaims']['delete']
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
    getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsMutationOptions<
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

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
        getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(toValue(params))
          .resourceclaims(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    'PUT',
  ] as const
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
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
    getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationOptions<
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

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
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
    getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationOptions<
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

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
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
    getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameMutationOptions<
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

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
        getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(toValue(params))
          .resourceclaims(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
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
    getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusMutationOptions<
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

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaims/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaims']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaims(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaims']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaims']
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
    getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusMutationOptions<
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

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
    >['resourceclaimtemplates']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaimtemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']['get']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(toValue(params))
          .resourceclaimtemplates.get({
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

export function getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    'POST',
  ] as const
}

export function getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaimtemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']['post']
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
    getPostApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesMutationOptions<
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

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates',
    'DELETE',
  ] as const
}

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaimtemplates.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
              >['resourceclaimtemplates']['delete']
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
    getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesMutationOptions<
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

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaimtemplates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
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
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaimtemplates']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaimtemplates']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
        >['resourceclaimtemplates']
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
        getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .namespaces(toValue(params))
          .resourceclaimtemplates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    'PUT',
  ] as const
}

export function getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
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
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaimtemplates(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaimtemplates']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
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
    getPutApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationOptions<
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

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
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
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaimtemplates(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaimtemplates']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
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
    getDeleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationOptions<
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

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationKey() {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/namespaces/{namespace}/resourceclaimtemplates/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
            >['resourceclaimtemplates']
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
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .namespaces(toValue(params))
        .resourceclaimtemplates(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
          >['resourceclaimtemplates']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
      >['resourceclaimtemplates']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                  >['resourceclaimtemplates']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['namespaces']
                >['resourceclaimtemplates']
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
    getPatchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameMutationOptions<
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

export function getApisResourceK8sIoV1ResourceclaimsQueryKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceclaims'] as const
}

export function getApisResourceK8sIoV1ResourceclaimsQueryOptions(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1ResourceclaimsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.resourceclaims.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1Resourceclaims<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1ResourceclaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaims']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1ResourceclaimsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.resourceclaims.get({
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

export function getApisResourceK8sIoV1ResourceclaimtemplatesQueryKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceclaimtemplates'] as const
}

export function getApisResourceK8sIoV1ResourceclaimtemplatesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']
  >[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1ResourceclaimtemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.resourceclaimtemplates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1Resourceclaimtemplates<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']>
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
                (typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1ResourceclaimtemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['resource.k8s.io']['v1']['resourceclaimtemplates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1ResourceclaimtemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.resourceclaimtemplates.get({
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

export function getApisResourceK8sIoV1ResourceslicesQueryKey(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices', keyArgs] as const
}

export function getApisResourceK8sIoV1ResourceslicesQueryOptions(
  options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1ResourceslicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.resourceslices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1Resourceslices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1ResourceslicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1ResourceslicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.resourceslices.get({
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

export function getPostApisResourceK8sIoV1ResourceslicesMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices', 'POST'] as const
}

export function getPostApisResourceK8sIoV1ResourceslicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisResourceK8sIoV1ResourceslicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.resourceslices.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisResourceK8sIoV1Resourceslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['post']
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
  const mutationDefaults = getPostApisResourceK8sIoV1ResourceslicesMutationOptions<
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

export function getDeleteApisResourceK8sIoV1ResourceslicesMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices', 'DELETE'] as const
}

export function getDeleteApisResourceK8sIoV1ResourceslicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1ResourceslicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.resourceslices.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1Resourceslices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>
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
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']['delete']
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
  const mutationDefaults = getDeleteApisResourceK8sIoV1ResourceslicesMutationOptions<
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

export function getApisResourceK8sIoV1ResourceslicesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
) {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices/{name}', toValue(params)] as const
}

export function getApisResourceK8sIoV1ResourceslicesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisResourceK8sIoV1ResourceslicesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .resourceslices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1ResourceslicesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1ResourceslicesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisResourceK8sIoV1ResourceslicesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1
          .resourceslices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisResourceK8sIoV1ResourceslicesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices/{name}', 'PUT'] as const
}

export function getPutApisResourceK8sIoV1ResourceslicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisResourceK8sIoV1ResourceslicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .resourceslices(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisResourceK8sIoV1ResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['put']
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
  const mutationDefaults = getPutApisResourceK8sIoV1ResourceslicesNameMutationOptions<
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

export function getDeleteApisResourceK8sIoV1ResourceslicesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices/{name}', 'DELETE'] as const
}

export function getDeleteApisResourceK8sIoV1ResourceslicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisResourceK8sIoV1ResourceslicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .resourceslices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisResourceK8sIoV1ResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['resourceslices']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['delete']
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
  const mutationDefaults = getDeleteApisResourceK8sIoV1ResourceslicesNameMutationOptions<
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

export function getPatchApisResourceK8sIoV1ResourceslicesNameMutationKey() {
  return ['apis', '/apis/resource.k8s.io/v1/resourceslices/{name}', 'PATCH'] as const
}

export function getPatchApisResourceK8sIoV1ResourceslicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisResourceK8sIoV1ResourceslicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1
        .resourceslices(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisResourceK8sIoV1ResourceslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['resourceslices']>['patch']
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
  const mutationDefaults = getPatchApisResourceK8sIoV1ResourceslicesNameMutationOptions<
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

export function getApisResourceK8sIoV1WatchDeviceclassesQueryKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/deviceclasses'] as const
}

export function getApisResourceK8sIoV1WatchDeviceclassesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']
  >[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1WatchDeviceclassesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch.deviceclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchDeviceclasses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']>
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchDeviceclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1WatchDeviceclassesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch.deviceclasses.get({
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

export function getApisResourceK8sIoV1WatchDeviceclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>[0]
  >,
) {
  return ['apis', '/apis/resource.k8s.io/v1/watch/deviceclasses/{name}', toValue(params)] as const
}

export function getApisResourceK8sIoV1WatchDeviceclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisResourceK8sIoV1WatchDeviceclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch
        .deviceclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchDeviceclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchDeviceclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['deviceclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisResourceK8sIoV1WatchDeviceclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .deviceclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisResourceK8sIoV1WatchDevicetaintrulesQueryKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/devicetaintrules'] as const
}

export function getApisResourceK8sIoV1WatchDevicetaintrulesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
  >[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1WatchDevicetaintrulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch.devicetaintrules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchDevicetaintrules<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']>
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchDevicetaintrulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1WatchDevicetaintrulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch.devicetaintrules.get({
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

export function getApisResourceK8sIoV1WatchDevicetaintrulesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/devicetaintrules/{name}',
    toValue(params),
  ] as const
}

export function getApisResourceK8sIoV1WatchDevicetaintrulesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisResourceK8sIoV1WatchDevicetaintrulesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch
        .devicetaintrules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchDevicetaintrulesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchDevicetaintrulesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['devicetaintrules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisResourceK8sIoV1WatchDevicetaintrulesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .devicetaintrules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaims',
    toValue(params),
  ] as const
}

export function getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
    >['resourceclaims']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .resourceclaims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaims<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaims']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaims']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
                >['resourceclaims']['get']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
                >['resourceclaims']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaims']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .resourceclaims.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaims']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaims/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaims']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaims']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .resourceclaims(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
          >['resourceclaims']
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
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
          >['resourceclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
                  >['resourceclaims']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
                  >['resourceclaims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaims']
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
        getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .resourceclaims(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaimtemplates',
    toValue(params),
  ] as const
}

export function getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
    >['resourceclaimtemplates']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .resourceclaimtemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaimtemplates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaimtemplates']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
                >['resourceclaimtemplates']['get']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
                >['resourceclaimtemplates']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaimtemplates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .resourceclaimtemplates.get({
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

export function getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaimtemplates']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/resource.k8s.io/v1/watch/namespaces/{namespace}/resourceclaimtemplates/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaimtemplates']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaimtemplates']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .resourceclaimtemplates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
          >['resourceclaimtemplates']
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
            (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
          >['resourceclaimtemplates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
      >['resourceclaimtemplates']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
                  >['resourceclaimtemplates']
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
                    (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
                  >['resourceclaimtemplates']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['resource.k8s.io']['v1']['watch']['namespaces']
        >['resourceclaimtemplates']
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
        getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .resourceclaimtemplates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisResourceK8sIoV1WatchResourceclaimsQueryKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/resourceclaims'] as const
}

export function getApisResourceK8sIoV1WatchResourceclaimsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']
  >[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1WatchResourceclaimsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch.resourceclaims.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchResourceclaims<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']>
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchResourceclaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaims']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1WatchResourceclaimsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch.resourceclaims.get({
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

export function getApisResourceK8sIoV1WatchResourceclaimtemplatesQueryKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/resourceclaimtemplates'] as const
}

export function getApisResourceK8sIoV1WatchResourceclaimtemplatesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
  >[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1WatchResourceclaimtemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'resource.k8s.io'
      ].v1.watch.resourceclaimtemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchResourceclaimtemplates<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchResourceclaimtemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceclaimtemplates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1WatchResourceclaimtemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'resource.k8s.io'
        ].v1.watch.resourceclaimtemplates.get({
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

export function getApisResourceK8sIoV1WatchResourceslicesQueryKey() {
  return ['apis', '/apis/resource.k8s.io/v1/watch/resourceslices'] as const
}

export function getApisResourceK8sIoV1WatchResourceslicesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']
  >[0],
) {
  return {
    queryKey: getApisResourceK8sIoV1WatchResourceslicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch.resourceslices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchResourceslices<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']>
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
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchResourceslicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisResourceK8sIoV1WatchResourceslicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch.resourceslices.get({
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

export function getApisResourceK8sIoV1WatchResourceslicesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>[0]
  >,
) {
  return ['apis', '/apis/resource.k8s.io/v1/watch/resourceslices/{name}', toValue(params)] as const
}

export function getApisResourceK8sIoV1WatchResourceslicesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisResourceK8sIoV1WatchResourceslicesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['resource.k8s.io'].v1.watch
        .resourceslices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisResourceK8sIoV1WatchResourceslicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']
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
                  (typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisResourceK8sIoV1WatchResourceslicesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['resource.k8s.io']['v1']['watch']['resourceslices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisResourceK8sIoV1WatchResourceslicesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['resource.k8s.io'].v1.watch
          .resourceslices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
