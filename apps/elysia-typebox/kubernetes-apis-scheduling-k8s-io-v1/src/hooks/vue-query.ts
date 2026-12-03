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

export function getApisSchedulingK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/'] as const
}

export function getApisSchedulingK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisSchedulingK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisSchedulingK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisSchedulingK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisSchedulingK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.get({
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

export function getApisSchedulingK8sIoV1PriorityclassesQueryKey(
  options?: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses', keyArgs] as const
}

export function getApisSchedulingK8sIoV1PriorityclassesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']
  >[0],
) {
  return {
    queryKey: getApisSchedulingK8sIoV1PriorityclassesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1.priorityclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisSchedulingK8sIoV1Priorityclasses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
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
              ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisSchedulingK8sIoV1PriorityclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisSchedulingK8sIoV1PriorityclassesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.priorityclasses.get({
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

export function getPostApisSchedulingK8sIoV1PriorityclassesMutationKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses', 'POST'] as const
}

export function getPostApisSchedulingK8sIoV1PriorityclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisSchedulingK8sIoV1PriorityclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1.priorityclasses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisSchedulingK8sIoV1Priorityclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']>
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
              ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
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
  const mutationDefaults = getPostApisSchedulingK8sIoV1PriorityclassesMutationOptions<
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

export function getDeleteApisSchedulingK8sIoV1PriorityclassesMutationKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses', 'DELETE'] as const
}

export function getDeleteApisSchedulingK8sIoV1PriorityclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisSchedulingK8sIoV1PriorityclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1.priorityclasses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisSchedulingK8sIoV1Priorityclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']>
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
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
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
  const mutationDefaults = getDeleteApisSchedulingK8sIoV1PriorityclassesMutationOptions<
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

export function getApisSchedulingK8sIoV1PriorityclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
) {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses/{name}', toValue(params)] as const
}

export function getApisSchedulingK8sIoV1PriorityclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisSchedulingK8sIoV1PriorityclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1
        .priorityclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisSchedulingK8sIoV1PriorityclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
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
                  (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisSchedulingK8sIoV1PriorityclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisSchedulingK8sIoV1PriorityclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1
          .priorityclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisSchedulingK8sIoV1PriorityclassesNameMutationKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses/{name}', 'PUT'] as const
}

export function getPutApisSchedulingK8sIoV1PriorityclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisSchedulingK8sIoV1PriorityclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1
        .priorityclasses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisSchedulingK8sIoV1PriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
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
  const mutationDefaults = getPutApisSchedulingK8sIoV1PriorityclassesNameMutationOptions<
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

export function getDeleteApisSchedulingK8sIoV1PriorityclassesNameMutationKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses/{name}', 'DELETE'] as const
}

export function getDeleteApisSchedulingK8sIoV1PriorityclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisSchedulingK8sIoV1PriorityclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1
        .priorityclasses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisSchedulingK8sIoV1PriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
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
  const mutationDefaults = getDeleteApisSchedulingK8sIoV1PriorityclassesNameMutationOptions<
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

export function getPatchApisSchedulingK8sIoV1PriorityclassesNameMutationKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses/{name}', 'PATCH'] as const
}

export function getPatchApisSchedulingK8sIoV1PriorityclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisSchedulingK8sIoV1PriorityclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1
        .priorityclasses(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisSchedulingK8sIoV1PriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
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
  const mutationDefaults = getPatchApisSchedulingK8sIoV1PriorityclassesNameMutationOptions<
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

export function getApisSchedulingK8sIoV1WatchPriorityclassesQueryKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/watch/priorityclasses'] as const
}

export function getApisSchedulingK8sIoV1WatchPriorityclassesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
  >[0],
) {
  return {
    queryKey: getApisSchedulingK8sIoV1WatchPriorityclassesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1.watch.priorityclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisSchedulingK8sIoV1WatchPriorityclasses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']>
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
                (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisSchedulingK8sIoV1WatchPriorityclassesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisSchedulingK8sIoV1WatchPriorityclassesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.watch.priorityclasses.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisSchedulingK8sIoV1WatchPriorityclassesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']>[0]
  >,
) {
  return [
    'apis',
    '/apis/scheduling.k8s.io/v1/watch/priorityclasses/{name}',
    toValue(params),
  ] as const
}

export function getApisSchedulingK8sIoV1WatchPriorityclassesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisSchedulingK8sIoV1WatchPriorityclassesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['scheduling.k8s.io'].v1.watch
        .priorityclasses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisSchedulingK8sIoV1WatchPriorityclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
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
                  (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisSchedulingK8sIoV1WatchPriorityclassesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisSchedulingK8sIoV1WatchPriorityclassesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.watch
          .priorityclasses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
