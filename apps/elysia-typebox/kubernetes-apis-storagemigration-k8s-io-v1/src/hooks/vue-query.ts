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

export function getApisStoragemigrationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/'] as const
}

export function getApisStoragemigrationK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisStoragemigrationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisStoragemigrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStoragemigrationK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStoragemigrationK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1.get({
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

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey(
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', keyArgs] as const
}

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
  >[0],
) {
  return {
    queryKey: getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'storagemigration.k8s.io'
      ].v1.storageversionmigrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStoragemigrationK8sIoV1Storageversionmigrations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStoragemigrationK8sIoV1StorageversionmigrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'storagemigration.k8s.io'
        ].v1.storageversionmigrations.get({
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

export function getPostApisStoragemigrationK8sIoV1StorageversionmigrationsMutationKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', 'POST'] as const
}

export function getPostApisStoragemigrationK8sIoV1StorageversionmigrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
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
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisStoragemigrationK8sIoV1StorageversionmigrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'storagemigration.k8s.io'
      ].v1.storageversionmigrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisStoragemigrationK8sIoV1Storageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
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
    getPostApisStoragemigrationK8sIoV1StorageversionmigrationsMutationOptions<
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

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsMutationKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', 'DELETE'] as const
}

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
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
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'storagemigration.k8s.io'
      ].v1.storageversionmigrations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStoragemigrationK8sIoV1Storageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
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
    getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsMutationOptions<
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

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    toValue(params),
  ] as const
}

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
        getApisStoragemigrationK8sIoV1StorageversionmigrationsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'PUT',
  ] as const
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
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

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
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

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameMutationOptions<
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

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    toValue(params),
  ] as const
}

export function getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
        getApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationOptions<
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

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1
        .storageversionmigrations(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
    getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusMutationOptions<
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

export function getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations'] as const
}

export function getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
  >[0],
) {
  return {
    queryKey: getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'storagemigration.k8s.io'
      ].v1.watch.storageversionmigrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStoragemigrationK8sIoV1WatchStorageversionmigrations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'storagemigration.k8s.io'
        ].v1.watch.storageversionmigrations.get({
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

export function getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/{name}',
    toValue(params),
  ] as const
}

export function getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['storagemigration.k8s.io'].v1.watch
        .storageversionmigrations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisStoragemigrationK8sIoV1WatchStorageversionmigrationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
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
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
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
                  (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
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
        getApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1.watch
          .storageversionmigrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
