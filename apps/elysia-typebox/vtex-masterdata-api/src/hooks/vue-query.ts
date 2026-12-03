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

export function getApiKey() {
  return ['api'] as const
}

export function getApiDataentitiesQueryKey() {
  return ['api', '/api/dataentities'] as const
}

export function getApiDataentitiesQueryOptions(
  options: Parameters<typeof client.api.dataentities.get>[0],
) {
  return {
    queryKey: getApiDataentitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.dataentities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentities<
  TData = Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.dataentities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.dataentities.get>>, { error: null }>['data'],
          ReturnType<typeof getApiDataentitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.dataentities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDataentitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.dataentities.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDataentitiesAcronymQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
) {
  return ['api', '/api/dataentities/{acronym}', toValue(params)] as const
}

export function getApiDataentitiesAcronymQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesAcronymQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesAcronym<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesAcronymQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDataentitiesAcronymQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiDataentitiesAcronymDocumentsMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesAcronymDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesAcronymDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[0]
            options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['put']>[1]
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsMutationOptions<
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

export function getPostApiDataentitiesAcronymDocumentsMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'POST'] as const
}

export function getPostApiDataentitiesAcronymDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesAcronymDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesAcronymDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['post']>[1]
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
  const mutationDefaults = getPostApiDataentitiesAcronymDocumentsMutationOptions<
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

export function getPatchApiDataentitiesAcronymDocumentsMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents', 'PATCH'] as const
}

export function getPatchApiDataentitiesAcronymDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataentitiesAcronymDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesAcronymDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['documents']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[0]
            options: Parameters<ReturnType<typeof client.api.dataentities>['documents']['patch']>[1]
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
  const mutationDefaults = getPatchApiDataentitiesAcronymDocumentsMutationOptions<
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

export function getApiDataentitiesAcronymDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
) {
  return [
    'api',
    '/api/dataentities/{acronym}/documents/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiDataentitiesAcronymDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesAcronymDocumentsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesAcronymDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesAcronymDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDataentitiesAcronymDocumentsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .documents(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiDataentitiesAcronymDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesAcronymDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesAcronymDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['put']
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsIdMutationOptions<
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

export function getDeleteApiDataentitiesAcronymDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesAcronymDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesAcronymDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesAcronymDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesAcronymDocumentsIdMutationOptions<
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

export function getPatchApiDataentitiesAcronymDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDataentitiesAcronymDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataentitiesAcronymDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesAcronymDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['patch']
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
  const mutationDefaults = getPatchApiDataentitiesAcronymDocumentsIdMutationOptions<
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

export function getPostApiDataentitiesAcronymDocumentsIdClustersMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/clusters', 'POST'] as const
}

export function getPostApiDataentitiesAcronymDocumentsIdClustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesAcronymDocumentsIdClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesAcronymDocumentsIdClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['clusters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.dataentities>['documents']
                >['clusters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.dataentities>['documents']
              >['clusters']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.dataentities>['documents']
              >['clusters']['post']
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
  const mutationDefaults = getPostApiDataentitiesAcronymDocumentsIdClustersMutationOptions<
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

export function getPutApiDataentitiesAcronymDocumentsIdScoreMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsIdScoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesAcronymDocumentsIdScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .score.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesAcronymDocumentsIdScore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']['put']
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsIdScoreMutationOptions<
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

export function getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score/{field-name}', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .score(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesAcronymDocumentsIdScoreFieldName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationOptions<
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

export function getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/score/{field-name}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .score(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesAcronymDocumentsIdScoreFieldName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['score']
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
  const mutationDefaults = getDeleteApiDataentitiesAcronymDocumentsIdScoreFieldNameMutationOptions<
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

export function getApiDataentitiesAcronymDocumentsIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
) {
  return [
    'api',
    '/api/dataentities/{acronym}/documents/{id}/versions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiDataentitiesAcronymDocumentsIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesAcronymDocumentsIdVersionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .versions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesAcronymDocumentsIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.dataentities>['documents']
                >['versions']['get']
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
                  ReturnType<typeof client.api.dataentities>['documents']
                >['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesAcronymDocumentsIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiDataentitiesAcronymDocumentsIdVersionsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .documents(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']>[0]
  >,
) {
  return [
    'api',
    '/api/dataentities/{acronym}/documents/{id}/versions/{versionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .versions(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesAcronymDocumentsIdVersionsVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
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
                  ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiDataentitiesAcronymDocumentsIdVersionsVersionIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .documents(toValue(params2))
          .versions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/versions/{versionId}', 'PUT'] as const
}

export function getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))
        .versions(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesAcronymDocumentsIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']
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
  const mutationDefaults = getPutApiDataentitiesAcronymDocumentsIdVersionsVersionIdMutationOptions<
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

export function getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsMutationKey() {
  return ['api', '/api/dataentities/{acronym}/documents/{id}/{field}/attachments', 'POST'] as const
}

export function getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))(toValue(params3))
        .attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesAcronymDocumentsIdFieldAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
                >['attachments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
              >['attachments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
              >['attachments']['post']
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
  const mutationDefaults = getPostApiDataentitiesAcronymDocumentsIdFieldAttachmentsMutationOptions<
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

export function getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
    >[0]
  >,
) {
  return [
    'api',
    '/api/dataentities/{acronym}/documents/{id}/{field}/attachments/{file-name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents(toValue(params2))(toValue(params3))
        .attachments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']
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
            ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
          >['attachments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>>['attachments']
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
                    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
                  >['attachments']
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
                    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
                  >['attachments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.dataentities>['documents']>
        >['attachments']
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
        getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .documents(toValue(params2))(toValue(params3))
          .attachments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDataentitiesAcronymScrollQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
) {
  return ['api', '/api/dataentities/{acronym}/scroll', toValue(params)] as const
}

export function getApiDataentitiesAcronymScrollQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesAcronymScrollQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .scroll.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesAcronymScroll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['scroll']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesAcronymScrollQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDataentitiesAcronymScrollQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .scroll.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDataentitiesAcronymSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{acronym}/search', toValue(params), keyArgs] as const
}

export function getApiDataentitiesAcronymSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesAcronymSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesAcronymSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesAcronymSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDataentitiesAcronymSearchQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .search.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
