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

export function getAdminKey() {
  return ['__admin'] as const
}

export function getAdminMappingsQueryKey(
  options?: Parameters<typeof client.__admin.mappings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['__admin', '/__admin/mappings', keyArgs] as const
}

export function getAdminMappingsQueryOptions(
  options?: Parameters<typeof client.__admin.mappings.get>[0],
) {
  return {
    queryKey: getAdminMappingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__admin.mappings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminMappings<
  TData = Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.mappings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminMappingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__admin.mappings.get({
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

export function getPostAdminMappingsMutationKey() {
  return ['__admin', '/__admin/mappings', 'POST'] as const
}

export function getPostAdminMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.mappings.post>[0]
      options?: Parameters<typeof client.__admin.mappings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.mappings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.__admin.mappings.post>[0]
            options?: Parameters<typeof client.__admin.mappings.post>[1]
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
  const mutationDefaults = getPostAdminMappingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAdminMappingsMutationKey() {
  return ['__admin', '/__admin/mappings', 'DELETE'] as const
}

export function getDeleteAdminMappingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.mappings.delete>[0]
      options?: Parameters<typeof client.__admin.mappings.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminMappingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.mappings.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.mappings.delete>[0]
            options?: Parameters<typeof client.__admin.mappings.delete>[1]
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
  const mutationDefaults = getDeleteAdminMappingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminMappingsFindByMetadataMutationKey() {
  return ['__admin', '/__admin/mappings/find-by-metadata', 'POST'] as const
}

export function getPostAdminMappingsFindByMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsFindByMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings['find-by-metadata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminMappingsFindByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[0]
            options?: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[1]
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
  const mutationDefaults = getPostAdminMappingsFindByMetadataMutationOptions<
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

export function getPostAdminMappingsImportMutationKey() {
  return ['__admin', '/__admin/mappings/import', 'POST'] as const
}

export function getPostAdminMappingsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.mappings.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.mappings.import.post>[0]
      options?: Parameters<typeof client.__admin.mappings.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminMappingsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.mappings.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.mappings.import.post>[0]
            options?: Parameters<typeof client.__admin.mappings.import.post>[1]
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
  const mutationDefaults = getPostAdminMappingsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminMappingsRemoveByMetadataMutationKey() {
  return ['__admin', '/__admin/mappings/remove-by-metadata', 'POST'] as const
}

export function getPostAdminMappingsRemoveByMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsRemoveByMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings['remove-by-metadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminMappingsRemoveByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[0]
            options?: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[1]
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
  const mutationDefaults = getPostAdminMappingsRemoveByMetadataMutationOptions<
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

export function getPostAdminMappingsResetMutationKey() {
  return ['__admin', '/__admin/mappings/reset', 'POST'] as const
}

export function getPostAdminMappingsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.mappings.reset.post>[0]
      options?: Parameters<typeof client.__admin.mappings.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminMappingsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.mappings.reset.post>[0]
            options?: Parameters<typeof client.__admin.mappings.reset.post>[1]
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
  const mutationDefaults = getPostAdminMappingsResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminMappingsSaveMutationKey() {
  return ['__admin', '/__admin/mappings/save', 'POST'] as const
}

export function getPostAdminMappingsSaveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.save.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.mappings.save.post>[0]
      options?: Parameters<typeof client.__admin.mappings.save.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminMappingsSaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings.save.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminMappingsSave<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.save.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.mappings.save.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.mappings.save.post>[0]
            options?: Parameters<typeof client.__admin.mappings.save.post>[1]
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
  const mutationDefaults = getPostAdminMappingsSaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminMappingsStubMappingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.mappings>[0]>,
) {
  return ['__admin', '/__admin/mappings/{stubMappingId}', toValue(params)] as const
}

export function getAdminMappingsStubMappingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.mappings>[0]>,
  options?: Parameters<ReturnType<typeof client.__admin.mappings>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminMappingsStubMappingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__admin
        .mappings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminMappingsStubMappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.mappings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminMappingsStubMappingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.__admin.mappings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminMappingsStubMappingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__admin
          .mappings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAdminMappingsStubMappingIdMutationKey() {
  return ['__admin', '/__admin/mappings/{stubMappingId}', 'PUT'] as const
}

export function getPutAdminMappingsStubMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.__admin.mappings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminMappingsStubMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminMappingsStubMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.mappings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[1]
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
  const mutationDefaults = getPutAdminMappingsStubMappingIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAdminMappingsStubMappingIdMutationKey() {
  return ['__admin', '/__admin/mappings/{stubMappingId}', 'DELETE'] as const
}

export function getDeleteAdminMappingsStubMappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.__admin.mappings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminMappingsStubMappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.mappings(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminMappingsStubMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.mappings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[1]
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
  const mutationDefaults = getDeleteAdminMappingsStubMappingIdMutationOptions<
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

export function getPostAdminNearMissesRequestMutationKey() {
  return ['__admin', '/__admin/near-misses/request', 'POST'] as const
}

export function getPostAdminNearMissesRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[0]
      options?: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminNearMissesRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin['near-misses'].request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminNearMissesRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[0]
            options?: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[1]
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
  const mutationDefaults = getPostAdminNearMissesRequestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminNearMissesRequestPatternMutationKey() {
  return ['__admin', '/__admin/near-misses/request-pattern', 'POST'] as const
}

export function getPostAdminNearMissesRequestPatternMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[0]
      options?: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminNearMissesRequestPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin['near-misses']['request-pattern'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminNearMissesRequestPattern<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[0]
            options?: Parameters<
              (typeof client.__admin)['near-misses']['request-pattern']['post']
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
  const mutationDefaults = getPostAdminNearMissesRequestPatternMutationOptions<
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

export function getPostAdminRecordingsSnapshotMutationKey() {
  return ['__admin', '/__admin/recordings/snapshot', 'POST'] as const
}

export function getPostAdminRecordingsSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.recordings.snapshot.post>[0]
      options?: Parameters<typeof client.__admin.recordings.snapshot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRecordingsSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.recordings.snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRecordingsSnapshot<
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.__admin.recordings.snapshot.post>[0]
            options?: Parameters<typeof client.__admin.recordings.snapshot.post>[1]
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
  const mutationDefaults = getPostAdminRecordingsSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminRecordingsStartMutationKey() {
  return ['__admin', '/__admin/recordings/start', 'POST'] as const
}

export function getPostAdminRecordingsStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.recordings.start.post>[0]
      options?: Parameters<typeof client.__admin.recordings.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRecordingsStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.recordings.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRecordingsStart<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.recordings.start.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.__admin.recordings.start.post>[0]
            options?: Parameters<typeof client.__admin.recordings.start.post>[1]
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
  const mutationDefaults = getPostAdminRecordingsStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminRecordingsStatusQueryKey() {
  return ['__admin', '/__admin/recordings/status'] as const
}

export function getAdminRecordingsStatusQueryOptions(
  options?: Parameters<typeof client.__admin.recordings.status.get>[0],
) {
  return {
    queryKey: getAdminRecordingsStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__admin.recordings.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminRecordingsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminRecordingsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.recordings.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminRecordingsStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__admin.recordings.status.get({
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

export function getPostAdminRecordingsStopMutationKey() {
  return ['__admin', '/__admin/recordings/stop', 'POST'] as const
}

export function getPostAdminRecordingsStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.recordings.stop.post>[0]
      options?: Parameters<typeof client.__admin.recordings.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRecordingsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.recordings.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRecordingsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.recordings.stop.post>[0]
            options?: Parameters<typeof client.__admin.recordings.stop.post>[1]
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
  const mutationDefaults = getPostAdminRecordingsStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminRequestsQueryKey(
  options?: Parameters<typeof client.__admin.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['__admin', '/__admin/requests', keyArgs] as const
}

export function getAdminRequestsQueryOptions(
  options?: Parameters<typeof client.__admin.requests.get>[0],
) {
  return {
    queryKey: getAdminRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__admin.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminRequests<
  TData = Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
          ReturnType<typeof getAdminRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__admin.requests.get({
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

export function getDeleteAdminRequestsMutationKey() {
  return ['__admin', '/__admin/requests', 'DELETE'] as const
}

export function getDeleteAdminRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.requests.delete>[0]
      options?: Parameters<typeof client.__admin.requests.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.requests.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.requests.delete>[0]
            options?: Parameters<typeof client.__admin.requests.delete>[1]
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
  const mutationDefaults = getDeleteAdminRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminRequestsCountMutationKey() {
  return ['__admin', '/__admin/requests/count', 'POST'] as const
}

export function getPostAdminRequestsCountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.count.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.count.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.requests.count.post>[0]
      options?: Parameters<typeof client.__admin.requests.count.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.count.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRequestsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.count.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.requests.count.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.__admin.requests.count.post>[0]
            options?: Parameters<typeof client.__admin.requests.count.post>[1]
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
  const mutationDefaults = getPostAdminRequestsCountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminRequestsFindMutationKey() {
  return ['__admin', '/__admin/requests/find', 'POST'] as const
}

export function getPostAdminRequestsFindMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.find.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.requests.find.post>[0]
      options?: Parameters<typeof client.__admin.requests.find.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRequestsFind<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.find.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.requests.find.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.__admin.requests.find.post>[0]
            options?: Parameters<typeof client.__admin.requests.find.post>[1]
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
  const mutationDefaults = getPostAdminRequestsFindMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminRequestsRemoveMutationKey() {
  return ['__admin', '/__admin/requests/remove', 'POST'] as const
}

export function getPostAdminRequestsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.requests.remove.post>[0]
      options?: Parameters<typeof client.__admin.requests.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRequestsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.requests.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.__admin.requests.remove.post>[0]
            options?: Parameters<typeof client.__admin.requests.remove.post>[1]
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
  const mutationDefaults = getPostAdminRequestsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminRequestsRemoveByMetadataMutationKey() {
  return ['__admin', '/__admin/requests/remove-by-metadata', 'POST'] as const
}

export function getPostAdminRequestsRemoveByMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsRemoveByMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests['remove-by-metadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRequestsRemoveByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[0]
            options?: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[1]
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
  const mutationDefaults = getPostAdminRequestsRemoveByMetadataMutationOptions<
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

export function getPostAdminRequestsResetMutationKey() {
  return ['__admin', '/__admin/requests/reset', 'POST'] as const
}

export function getPostAdminRequestsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.requests.reset.post>[0]
      options?: Parameters<typeof client.__admin.requests.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminRequestsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminRequestsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.requests.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.requests.reset.post>[0]
            options?: Parameters<typeof client.__admin.requests.reset.post>[1]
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
  const mutationDefaults = getPostAdminRequestsResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminRequestsUnmatchedQueryKey() {
  return ['__admin', '/__admin/requests/unmatched'] as const
}

export function getAdminRequestsUnmatchedQueryOptions(
  options?: Parameters<typeof client.__admin.requests.unmatched.get>[0],
) {
  return {
    queryKey: getAdminRequestsUnmatchedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__admin.requests.unmatched.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminRequestsUnmatched<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminRequestsUnmatchedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.requests.unmatched.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminRequestsUnmatchedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__admin.requests.unmatched.get({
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

export function getAdminRequestsUnmatchedNearMissesQueryKey() {
  return ['__admin', '/__admin/requests/unmatched/near-misses'] as const
}

export function getAdminRequestsUnmatchedNearMissesQueryOptions(
  options?: Parameters<(typeof client.__admin.requests.unmatched)['near-misses']['get']>[0],
) {
  return {
    queryKey: getAdminRequestsUnmatchedNearMissesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__admin.requests.unmatched['near-misses'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminRequestsUnmatchedNearMisses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminRequestsUnmatchedNearMissesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.__admin.requests.unmatched)['near-misses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminRequestsUnmatchedNearMissesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__admin.requests.unmatched['near-misses'].get({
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

export function getAdminRequestsRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.requests>[0]>,
) {
  return ['__admin', '/__admin/requests/{requestId}', toValue(params)] as const
}

export function getAdminRequestsRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.__admin.requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminRequestsRequestIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__admin
        .requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminRequestsRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminRequestsRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.__admin.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminRequestsRequestIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__admin
          .requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAdminRequestsRequestIdMutationKey() {
  return ['__admin', '/__admin/requests/{requestId}', 'DELETE'] as const
}

export function getDeleteAdminRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.__admin.requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.requests(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.__admin.requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[1]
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
  const mutationDefaults = getDeleteAdminRequestsRequestIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdminResetMutationKey() {
  return ['__admin', '/__admin/reset', 'POST'] as const
}

export function getPostAdminResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.reset.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.reset.post>[0]
      options?: Parameters<typeof client.__admin.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.__admin.reset.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.reset.post>[0]
            options?: Parameters<typeof client.__admin.reset.post>[1]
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
  const mutationDefaults = getPostAdminResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminScenariosQueryKey() {
  return ['__admin', '/__admin/scenarios'] as const
}

export function getAdminScenariosQueryOptions(
  options?: Parameters<typeof client.__admin.scenarios.get>[0],
) {
  return {
    queryKey: getAdminScenariosQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__admin.scenarios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminScenarios<
  TData = Extract<
    Awaited<ReturnType<typeof client.__admin.scenarios.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.scenarios.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.__admin.scenarios.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminScenariosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__admin.scenarios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminScenariosQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__admin.scenarios.get({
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

export function getPostAdminScenariosResetMutationKey() {
  return ['__admin', '/__admin/scenarios/reset', 'POST'] as const
}

export function getPostAdminScenariosResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.scenarios.reset.post>[0]
      options?: Parameters<typeof client.__admin.scenarios.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminScenariosResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.scenarios.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminScenariosReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.scenarios.reset.post>[0]
            options?: Parameters<typeof client.__admin.scenarios.reset.post>[1]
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
  const mutationDefaults = getPostAdminScenariosResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminSettingsMutationKey() {
  return ['__admin', '/__admin/settings', 'POST'] as const
}

export function getPostAdminSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.__admin.settings.post>[0]
      options?: Parameters<typeof client.__admin.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.settings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.__admin.settings.post>[0]
            options?: Parameters<typeof client.__admin.settings.post>[1]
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
  const mutationDefaults = getPostAdminSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminShutdownMutationKey() {
  return ['__admin', '/__admin/shutdown', 'POST'] as const
}

export function getPostAdminShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.__admin.shutdown.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.__admin.shutdown.post>[0]
      options?: Parameters<typeof client.__admin.shutdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.__admin.shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.__admin.shutdown.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.__admin.shutdown.post>[0]
            options?: Parameters<typeof client.__admin.shutdown.post>[1]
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
  const mutationDefaults = getPostAdminShutdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
