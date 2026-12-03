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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1MattersQueryKey(options?: Parameters<typeof client.v1.matters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters', keyArgs] as const
}

export function getV1MattersQueryOptions(options?: Parameters<typeof client.v1.matters.get>[0]) {
  return {
    queryKey: getV1MattersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.matters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Matters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
          ReturnType<typeof getV1MattersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.matters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MattersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.matters.get({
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

export function getPostV1MattersMutationKey() {
  return ['v1', '/v1/matters', 'POST'] as const
}

export function getPostV1MattersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.matters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.matters.post>[0]
      options?: Parameters<typeof client.v1.matters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Matters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.matters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.matters.post>[0]
            options?: Parameters<typeof client.v1.matters.post>[1]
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
  const mutationDefaults = getPostV1MattersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}', toValue(params), keyArgs] as const
}

export function getV1MattersMatterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MattersMatterIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MattersMatterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MattersMatterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MattersMatterIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .matters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1MattersMatterIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}', 'PUT'] as const
}

export function getPutV1MattersMatterIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.matters>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MattersMatterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MattersMatterId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.matters>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['put']>[1]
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
  const mutationDefaults = getPutV1MattersMatterIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MattersMatterIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[1]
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
  const mutationDefaults = getDeleteV1MattersMatterIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdExportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/exports', toValue(params), keyArgs] as const
}

export function getV1MattersMatterIdExportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MattersMatterIdExportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .exports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MattersMatterIdExports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MattersMatterIdExportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MattersMatterIdExportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .matters(toValue(params))
          .exports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MattersMatterIdExportsMutationKey() {
  return ['v1', '/v1/matters/{matterId}/exports', 'POST'] as const
}

export function getPostV1MattersMatterIdExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMatterIdExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(toValue(params)).exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MattersMatterIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[1]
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
  const mutationDefaults = getPostV1MattersMatterIdExportsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdExportsExportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['exports']>[0]>,
) {
  return [
    'v1',
    '/v1/matters/{matterId}/exports/{exportId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1MattersMatterIdExportsExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['exports']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MattersMatterIdExportsExportIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .exports(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MattersMatterIdExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['exports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MattersMatterIdExportsExportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MattersMatterIdExportsExportIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .matters(toValue(params))
          .exports(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1MattersMatterIdExportsExportIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/exports/{exportId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdExportsExportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['exports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdExportsExportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .exports(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterIdExportsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['exports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']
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
  const mutationDefaults = getDeleteV1MattersMatterIdExportsExportIdMutationOptions<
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

export function getV1MattersMatterIdHoldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/holds', toValue(params), keyArgs] as const
}

export function getV1MattersMatterIdHoldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MattersMatterIdHoldsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .holds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MattersMatterIdHolds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MattersMatterIdHoldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MattersMatterIdHoldsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .matters(toValue(params))
          .holds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MattersMatterIdHoldsMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds', 'POST'] as const
}

export function getPostV1MattersMatterIdHoldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMatterIdHoldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(toValue(params)).holds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MattersMatterIdHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[1]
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
  const mutationDefaults = getPostV1MattersMatterIdHoldsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdHoldsHoldIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/matters/{matterId}/holds/{holdId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1MattersMatterIdHoldsHoldIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MattersMatterIdHoldsHoldIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .holds(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MattersMatterIdHoldsHoldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MattersMatterIdHoldsHoldIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1MattersMatterIdHoldsHoldIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .matters(toValue(params))
          .holds(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1MattersMatterIdHoldsHoldIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}', 'PUT'] as const
}

export function getPutV1MattersMatterIdHoldsHoldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MattersMatterIdHoldsHoldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .holds(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MattersMatterIdHoldsHoldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']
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
  const mutationDefaults = getPutV1MattersMatterIdHoldsHoldIdMutationOptions<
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

export function getDeleteV1MattersMatterIdHoldsHoldIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdHoldsHoldIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdHoldsHoldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .holds(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterIdHoldsHoldId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']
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
  const mutationDefaults = getDeleteV1MattersMatterIdHoldsHoldIdMutationOptions<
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

export function getV1MattersMatterIdHoldsHoldIdAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
) {
  return [
    'v1',
    '/v1/matters/{matterId}/holds/{holdId}/accounts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1MattersMatterIdHoldsHoldIdAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1MattersMatterIdHoldsHoldIdAccountsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .holds(toValue(params2))
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MattersMatterIdHoldsHoldIdAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MattersMatterIdHoldsHoldIdAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MattersMatterIdHoldsHoldIdAccountsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .matters(toValue(params))
          .holds(toValue(params2))
          .accounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MattersMatterIdHoldsHoldIdAccountsMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}/accounts', 'POST'] as const
}

export function getPostV1MattersMatterIdHoldsHoldIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMatterIdHoldsHoldIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .holds(toValue(params2))
        .accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MattersMatterIdHoldsHoldIdAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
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
  const mutationDefaults = getPostV1MattersMatterIdHoldsHoldIdAccountsMutationOptions<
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

export function getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}/accounts/{accountId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .holds(toValue(params2))
        .accounts(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['holds']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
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
  const mutationDefaults = getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdSavedQueriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/savedQueries', toValue(params), keyArgs] as const
}

export function getV1MattersMatterIdSavedQueriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MattersMatterIdSavedQueriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .savedQueries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MattersMatterIdSavedQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MattersMatterIdSavedQueriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MattersMatterIdSavedQueriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .matters(toValue(params))
          .savedQueries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1MattersMatterIdSavedQueriesMutationKey() {
  return ['v1', '/v1/matters/{matterId}/savedQueries', 'POST'] as const
}

export function getPostV1MattersMatterIdSavedQueriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMatterIdSavedQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .savedQueries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MattersMatterIdSavedQueries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[1]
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
  const mutationDefaults = getPostV1MattersMatterIdSavedQueriesMutationOptions<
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

export function getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0]>,
) {
  return [
    'v1',
    '/v1/matters/{matterId}/savedQueries/{savedQueryId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1MattersMatterIdSavedQueriesSavedQueryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .savedQueries(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MattersMatterIdSavedQueriesSavedQueryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .matters(toValue(params))
          .savedQueries(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/savedQueries/{savedQueryId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(toValue(params))
        .savedQueries(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterIdSavedQueriesSavedQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.matters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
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
  const mutationDefaults = getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdMutationOptions<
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

export function getV1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}', toValue(params), keyArgs] as const
}

export function getV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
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
  const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
