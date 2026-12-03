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

export function getV1beta3Key() {
  return ['v1beta3'] as const
}

export function getV1beta3NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{name}', toValue(params), keyArgs] as const
}

export function getV1beta3NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta3(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta3(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1beta3NameMutationKey() {
  return ['v1beta3', '/v1beta3/{name}', 'DELETE'] as const
}

export function getDeleteV1beta3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta3(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[1]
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
  const mutationDefaults = getDeleteV1beta3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta3NameLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{name}/locations', toValue(params), keyArgs] as const
}

export function getV1beta3NameLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3NameLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta3(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3NameLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta3>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3NameLocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta3(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3ParentEvaluationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['evaluations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{parent}/evaluations', toValue(params), keyArgs] as const
}

export function getV1beta3ParentEvaluationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['evaluations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3ParentEvaluationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta3(toValue(params))
        .evaluations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3ParentEvaluations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3ParentEvaluationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta3>['evaluations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3ParentEvaluationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta3(toValue(params))
          .evaluations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3ParentProcessorTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['processorTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{parent}/processorTypes', toValue(params), keyArgs] as const
}

export function getV1beta3ParentProcessorTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['processorTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3ParentProcessorTypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta3(toValue(params))
        .processorTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3ParentProcessorTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3ParentProcessorTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta3>['processorTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3ParentProcessorTypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta3(toValue(params))
          .processorTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta3ParentProcessorVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['processorVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{parent}/processorVersions', toValue(params), keyArgs] as const
}

export function getV1beta3ParentProcessorVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['processorVersions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3ParentProcessorVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta3(toValue(params))
        .processorVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3ParentProcessorVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3ParentProcessorVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta3>['processorVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3ParentProcessorVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta3(toValue(params))
          .processorVersions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1beta3ParentProcessorVersionsImportProcessorVersionMutationKey() {
  return ['v1beta3', '/v1beta3/{parent}/processorVersions:importProcessorVersion', 'POST'] as const
}

export function getPostV1beta3ParentProcessorVersionsImportProcessorVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta3ParentProcessorVersionsImportProcessorVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta3(toValue(params))
        ['processorVersions:importProcessorVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta3ParentProcessorVersionsImportProcessorVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1beta3
                >['processorVersions:importProcessorVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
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
    getPostV1beta3ParentProcessorVersionsImportProcessorVersionMutationOptions<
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

export function getPostV1beta3ParentProcessorVersionsTrainMutationKey() {
  return ['v1beta3', '/v1beta3/{parent}/processorVersions:train', 'POST'] as const
}

export function getPostV1beta3ParentProcessorVersionsTrainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta3ParentProcessorVersionsTrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta3(toValue(params))
        ['processorVersions:train'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta3ParentProcessorVersionsTrain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1beta3>['processorVersions:train']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta3>['processorVersions:train']['post']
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
  const mutationDefaults = getPostV1beta3ParentProcessorVersionsTrainMutationOptions<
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

export function getV1beta3ParentProcessorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{parent}/processors', toValue(params), keyArgs] as const
}

export function getV1beta3ParentProcessorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta3ParentProcessorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta3(toValue(params))
        .processors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta3ParentProcessors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta3ParentProcessorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta3ParentProcessorsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta3(toValue(params))
          .processors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1beta3ParentProcessorsMutationKey() {
  return ['v1beta3', '/v1beta3/{parent}/processors', 'POST'] as const
}

export function getPostV1beta3ParentProcessorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta3ParentProcessorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta3(toValue(params)).processors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta3ParentProcessors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[1]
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
  const mutationDefaults = getPostV1beta3ParentProcessorsMutationOptions<TError, TOnMutateResult>(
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
