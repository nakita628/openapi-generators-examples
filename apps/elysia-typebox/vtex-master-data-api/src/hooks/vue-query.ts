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

export function getPostApiDataentitiesAddressDocumentsMutationKey() {
  return ['api', '/api/dataentities/Address/documents', 'POST'] as const
}

export function getPostApiDataentitiesAddressDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.dataentities.Address.documents.post>[0]
      options: Parameters<typeof client.api.dataentities.Address.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesAddressDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Address.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesAddressDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.dataentities.Address.documents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.dataentities.Address.documents.post>[0]
            options: Parameters<typeof client.api.dataentities.Address.documents.post>[1]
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
  const mutationDefaults = getPostApiDataentitiesAddressDocumentsMutationOptions<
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

export function getDeleteApiDataentitiesAddressDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/Address/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesAddressDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities.Address.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesAddressDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Address.documents(
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesAddressDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities.Address.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.dataentities.Address.documents>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.dataentities.Address.documents>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesAddressDocumentsIdMutationOptions<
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

export function getPatchApiDataentitiesAddressDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/Address/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDataentitiesAddressDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities.Address.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataentitiesAddressDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Address.documents(
        toValue(params),
      ).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesAddressDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities.Address.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.dataentities.Address.documents>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.dataentities.Address.documents>['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.dataentities.Address.documents>['patch']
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
  const mutationDefaults = getPatchApiDataentitiesAddressDocumentsIdMutationOptions<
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

export function getPostApiDataentitiesClientDocumentsMutationKey() {
  return ['api', '/api/dataentities/Client/documents', 'POST'] as const
}

export function getPostApiDataentitiesClientDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.dataentities.Client.documents.post>[0]
      options: Parameters<typeof client.api.dataentities.Client.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDataentitiesClientDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesClientDocuments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.dataentities.Client.documents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.dataentities.Client.documents.post>[0]
            options: Parameters<typeof client.api.dataentities.Client.documents.post>[1]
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
  const mutationDefaults = getPostApiDataentitiesClientDocumentsMutationOptions<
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

export function getDeleteApiDataentitiesClientDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/Client/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesClientDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities.Client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesClientDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Client.documents(
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesClientDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities.Client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.dataentities.Client.documents>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.dataentities.Client.documents>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesClientDocumentsIdMutationOptions<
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

export function getPatchApiDataentitiesClientDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/Client/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDataentitiesClientDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities.Client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDataentitiesClientDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.dataentities.Client.documents(toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesClientDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities.Client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.dataentities.Client.documents>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.dataentities.Client.documents>['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.dataentities.Client.documents>['patch']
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
  const mutationDefaults = getPatchApiDataentitiesClientDocumentsIdMutationOptions<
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

export function getPostApiDataentitiesDataEntityNameDocumentsMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents', 'POST'] as const
}

export function getPostApiDataentitiesDataEntityNameDocumentsMutationOptions<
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
    mutationKey: getPostApiDataentitiesDataEntityNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDataentitiesDataEntityNameDocuments<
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
  const mutationDefaults = getPostApiDataentitiesDataEntityNameDocumentsMutationOptions<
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

export function getPatchApiDataentitiesDataEntityNameDocumentsMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents', 'PATCH'] as const
}

export function getPatchApiDataentitiesDataEntityNameDocumentsMutationOptions<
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
    mutationKey: getPatchApiDataentitiesDataEntityNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .documents.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDataentitiesDataEntityNameDocuments<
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
  const mutationDefaults = getPatchApiDataentitiesDataEntityNameDocumentsMutationOptions<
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

export function getApiDataentitiesDataEntityNameDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
) {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/documents/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiDataentitiesDataEntityNameDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesDataEntityNameDocumentsIdQueryKey(params, params2)),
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

export function useApiDataentitiesDataEntityNameDocumentsId<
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
          ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdQueryKey>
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
      queryKey: computed(() =>
        getApiDataentitiesDataEntityNameDocumentsIdQueryKey(params, params2),
      ),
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

export function getPutApiDataentitiesDataEntityNameDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'PUT'] as const
}

export function getPutApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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
    mutationKey: getPutApiDataentitiesDataEntityNameDocumentsIdMutationKey(),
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

export function usePutApiDataentitiesDataEntityNameDocumentsId<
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
  const mutationDefaults = getPutApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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

export function getDeleteApiDataentitiesDataEntityNameDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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
    mutationKey: getDeleteApiDataentitiesDataEntityNameDocumentsIdMutationKey(),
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

export function useDeleteApiDataentitiesDataEntityNameDocumentsId<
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
  const mutationDefaults = getDeleteApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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

export function getPatchApiDataentitiesDataEntityNameDocumentsIdMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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
    mutationKey: getPatchApiDataentitiesDataEntityNameDocumentsIdMutationKey(),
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

export function usePatchApiDataentitiesDataEntityNameDocumentsId<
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
  const mutationDefaults = getPatchApiDataentitiesDataEntityNameDocumentsIdMutationOptions<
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

export function getPostApiDataentitiesDataEntityNameDocumentsIdClustersMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/documents/{id}/clusters', 'POST'] as const
}

export function getPostApiDataentitiesDataEntityNameDocumentsIdClustersMutationOptions<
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
    mutationKey: getPostApiDataentitiesDataEntityNameDocumentsIdClustersMutationKey(),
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

export function usePostApiDataentitiesDataEntityNameDocumentsIdClusters<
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
  const mutationDefaults = getPostApiDataentitiesDataEntityNameDocumentsIdClustersMutationOptions<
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

export function getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/dataentities/{dataEntityName}/documents/{id}/versions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey(params, params2, options),
    ),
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

export function useApiDataentitiesDataEntityNameDocumentsIdVersions<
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
          ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey>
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
        getApiDataentitiesDataEntityNameDocumentsIdVersionsQueryKey(params, params2, clientOptions),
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

export function getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['documents']>['versions']>[0]
  >,
) {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/documents/{id}/versions/{versionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryOptions(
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
      getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey(
        params,
        params2,
        params3,
      ),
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

export function useApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId<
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
          ReturnType<typeof getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey>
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
        getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdQueryKey(
          params,
          params2,
          params3,
        ),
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

export function getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdMutationKey() {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/documents/{id}/versions/{versionId}',
    'PUT',
  ] as const
}

export function getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdMutationOptions<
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
    mutationKey: getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdMutationKey(),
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

export function usePutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionId<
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
  const mutationDefaults =
    getPutApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdMutationOptions<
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

export function getApiDataentitiesDataEntityNameIndicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
) {
  return ['api', '/api/dataentities/{dataEntityName}/indices', toValue(params)] as const
}

export function getApiDataentitiesDataEntityNameIndicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['indices']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesDataEntityNameIndicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .indices.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesDataEntityNameIndices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesDataEntityNameIndicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['indices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDataentitiesDataEntityNameIndicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .indices.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiDataentitiesDataEntityNameIndicesMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/indices', 'PUT'] as const
}

export function getPutApiDataentitiesDataEntityNameIndicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesDataEntityNameIndicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .indices.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesDataEntityNameIndices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['indices']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.dataentities>['indices']['put']>[1]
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
  const mutationDefaults = getPutApiDataentitiesDataEntityNameIndicesMutationOptions<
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

export function getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0]>,
) {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/indices/{index_name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiDataentitiesDataEntityNameIndicesIndexNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .indices(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesDataEntityNameIndicesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiDataentitiesDataEntityNameIndicesIndexNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .indices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiDataentitiesDataEntityNameIndicesIndexNameMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/indices/{index_name}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesDataEntityNameIndicesIndexNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesDataEntityNameIndicesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .indices(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesDataEntityNameIndicesIndexName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['indices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['indices']>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesDataEntityNameIndicesIndexNameMutationOptions<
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

export function getApiDataentitiesDataEntityNameSchemasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
) {
  return ['api', '/api/dataentities/{dataEntityName}/schemas', toValue(params)] as const
}

export function getApiDataentitiesDataEntityNameSchemasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['schemas']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesDataEntityNameSchemasQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .schemas.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesDataEntityNameSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesDataEntityNameSchemasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.dataentities>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDataentitiesDataEntityNameSchemasQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .schemas.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0]>,
) {
  return [
    'api',
    '/api/dataentities/{dataEntityName}/schemas/{schemaName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiDataentitiesDataEntityNameSchemasSchemaNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .schemas(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesDataEntityNameSchemasSchemaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiDataentitiesDataEntityNameSchemasSchemaNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .dataentities(toValue(params))
          .schemas(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiDataentitiesDataEntityNameSchemasSchemaNameMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/schemas/{schemaName}', 'PUT'] as const
}

export function getPutApiDataentitiesDataEntityNameSchemasSchemaNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDataentitiesDataEntityNameSchemasSchemaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .schemas(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDataentitiesDataEntityNameSchemasSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['put']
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
  const mutationDefaults = getPutApiDataentitiesDataEntityNameSchemasSchemaNameMutationOptions<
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

export function getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameMutationKey() {
  return ['api', '/api/dataentities/{dataEntityName}/schemas/{schemaName}', 'DELETE'] as const
}

export function getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .schemas(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDataentitiesDataEntityNameSchemasSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.dataentities>['schemas']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.dataentities>['schemas']>['delete']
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
  const mutationDefaults = getDeleteApiDataentitiesDataEntityNameSchemasSchemaNameMutationOptions<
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

export function getApiDataentitiesDataEntityNameScrollQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{dataEntityName}/scroll', toValue(params), keyArgs] as const
}

export function getApiDataentitiesDataEntityNameScrollQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['scroll']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesDataEntityNameScrollQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .scroll.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesDataEntityNameScroll<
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
          ReturnType<typeof getApiDataentitiesDataEntityNameScrollQueryKey>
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
      queryKey: computed(() =>
        getApiDataentitiesDataEntityNameScrollQueryKey(params, clientOptions),
      ),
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

export function getApiDataentitiesDataEntityNameSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dataentities/{dataEntityName}/search', toValue(params), keyArgs] as const
}

export function getApiDataentitiesDataEntityNameSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.dataentities>[0]>,
  options: Parameters<ReturnType<typeof client.api.dataentities>['search']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDataentitiesDataEntityNameSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .dataentities(toValue(params))
        .search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDataentitiesDataEntityNameSearch<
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
          ReturnType<typeof getApiDataentitiesDataEntityNameSearchQueryKey>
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
      queryKey: computed(() =>
        getApiDataentitiesDataEntityNameSearchQueryKey(params, clientOptions),
      ),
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
