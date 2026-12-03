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

export function getBusinessLinesKey() {
  return ['businessLines'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getLegalEntitiesKey() {
  return ['legalEntities'] as const
}

export function getThemesKey() {
  return ['themes'] as const
}

export function getTransferInstrumentsKey() {
  return ['transferInstruments'] as const
}

export function getPostBusinessLinesMutationKey() {
  return ['businessLines', '/businessLines', 'POST'] as const
}

export function getPostBusinessLinesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.businessLines.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.businessLines.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.businessLines.post>[0]
      options?: Parameters<typeof client.businessLines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBusinessLinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businessLines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBusinessLines<
  TError = Exclude<Awaited<ReturnType<typeof client.businessLines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.businessLines.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.businessLines.post>[0]
            options?: Parameters<typeof client.businessLines.post>[1]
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
  const mutationDefaults = getPostBusinessLinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBusinessLinesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.businessLines>[0]>,
) {
  return ['businessLines', '/businessLines/{id}', toValue(params)] as const
}

export function getBusinessLinesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.businessLines>[0]>,
  options?: Parameters<ReturnType<typeof client.businessLines>['get']>[0],
) {
  return {
    queryKey: computed(() => getBusinessLinesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .businessLines(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBusinessLinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.businessLines>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businessLines>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBusinessLinesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.businessLines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBusinessLinesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .businessLines(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBusinessLinesIdMutationKey() {
  return ['businessLines', '/businessLines/{id}', 'DELETE'] as const
}

export function getDeleteBusinessLinesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.businessLines>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.businessLines>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.businessLines>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBusinessLinesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businessLines(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBusinessLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.businessLines>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businessLines>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.businessLines>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.businessLines>['delete']>[1]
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
  const mutationDefaults = getDeleteBusinessLinesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBusinessLinesIdMutationKey() {
  return ['businessLines', '/businessLines/{id}', 'PATCH'] as const
}

export function getPatchBusinessLinesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.businessLines>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.businessLines>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.businessLines>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBusinessLinesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.businessLines(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBusinessLinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.businessLines>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.businessLines>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.businessLines>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.businessLines>['patch']>[1]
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
  const mutationDefaults = getPatchBusinessLinesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDocumentsMutationKey() {
  return ['documents', '/documents', 'POST'] as const
}

export function getPostDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.documents.post>[0]
      options?: Parameters<typeof client.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.documents.post>[0]
            options?: Parameters<typeof client.documents.post>[1]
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
  const mutationDefaults = getPostDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/{id}', toValue(params), keyArgs] as const
}

export function getDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDocumentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDocumentsIdMutationKey() {
  return ['documents', '/documents/{id}', 'DELETE'] as const
}

export function getDeleteDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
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
  const mutationDefaults = getDeleteDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDocumentsIdMutationKey() {
  return ['documents', '/documents/{id}', 'PATCH'] as const
}

export function getPatchDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['patch']>[1]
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
  const mutationDefaults = getPatchDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLegalEntitiesMutationKey() {
  return ['legalEntities', '/legalEntities', 'POST'] as const
}

export function getPostLegalEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.legalEntities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.legalEntities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.legalEntities.post>[0]
      options?: Parameters<typeof client.legalEntities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legalEntities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.legalEntities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.legalEntities.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.legalEntities.post>[0]
            options?: Parameters<typeof client.legalEntities.post>[1]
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
  const mutationDefaults = getPostLegalEntitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLegalEntitiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
) {
  return ['legalEntities', '/legalEntities/{id}', toValue(params)] as const
}

export function getLegalEntitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: Parameters<ReturnType<typeof client.legalEntities>['get']>[0],
) {
  return {
    queryKey: computed(() => getLegalEntitiesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLegalEntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legalEntities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLegalEntitiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLegalEntitiesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .legalEntities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchLegalEntitiesIdMutationKey() {
  return ['legalEntities', '/legalEntities/{id}', 'PATCH'] as const
}

export function getPatchLegalEntitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legalEntities>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.legalEntities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLegalEntitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.legalEntities(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legalEntities>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.legalEntities>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.legalEntities>['patch']>[1]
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
  const mutationDefaults = getPatchLegalEntitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'legalEntities',
    '/legalEntities/{id}/acceptedTermsOfServiceDocument/{termsofserviceacceptancereference}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .acceptedTermsOfServiceDocument(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']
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
                  ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['acceptedTermsOfServiceDocument']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .legalEntities(toValue(params))
          .acceptedTermsOfServiceDocument(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLegalEntitiesIdBusinessLinesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
) {
  return ['legalEntities', '/legalEntities/{id}/businessLines', toValue(params)] as const
}

export function getLegalEntitiesIdBusinessLinesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: Parameters<ReturnType<typeof client.legalEntities>['businessLines']['get']>[0],
) {
  return {
    queryKey: computed(() => getLegalEntitiesIdBusinessLinesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .businessLines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLegalEntitiesIdBusinessLines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legalEntities>['businessLines']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLegalEntitiesIdBusinessLinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['businessLines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLegalEntitiesIdBusinessLinesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .legalEntities(toValue(params))
          .businessLines.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/checkTaxElectronicDeliveryConsent', 'POST'] as const
}

export function getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .checkTaxElectronicDeliveryConsent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdCheckTaxElectronicDeliveryConsent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['checkTaxElectronicDeliveryConsent']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdCheckTaxElectronicDeliveryConsentMutationOptions<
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

export function getPostLegalEntitiesIdCheckVerificationErrorsMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/checkVerificationErrors', 'POST'] as const
}

export function getPostLegalEntitiesIdCheckVerificationErrorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdCheckVerificationErrorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .checkVerificationErrors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdCheckVerificationErrors<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['checkVerificationErrors']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdCheckVerificationErrorsMutationOptions<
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

export function getPostLegalEntitiesIdConfirmDataReviewMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/confirmDataReview', 'POST'] as const
}

export function getPostLegalEntitiesIdConfirmDataReviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdConfirmDataReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .confirmDataReview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdConfirmDataReview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.legalEntities>['confirmDataReview']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.legalEntities>['confirmDataReview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['confirmDataReview']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdConfirmDataReviewMutationOptions<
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

export function getPostLegalEntitiesIdOnboardingLinksMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/onboardingLinks', 'POST'] as const
}

export function getPostLegalEntitiesIdOnboardingLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdOnboardingLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .onboardingLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdOnboardingLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.legalEntities>['onboardingLinks']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['onboardingLinks']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdOnboardingLinksMutationOptions<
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

export function getLegalEntitiesIdPciQuestionnairesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
) {
  return ['legalEntities', '/legalEntities/{id}/pciQuestionnaires', toValue(params)] as const
}

export function getLegalEntitiesIdPciQuestionnairesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>[0],
) {
  return {
    queryKey: computed(() => getLegalEntitiesIdPciQuestionnairesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .pciQuestionnaires.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLegalEntitiesIdPciQuestionnaires<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLegalEntitiesIdPciQuestionnairesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLegalEntitiesIdPciQuestionnairesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .legalEntities(toValue(params))
          .pciQuestionnaires.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesMutationKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/pciQuestionnaires/generatePciTemplates',
    'POST',
  ] as const
}

export function getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['generatePciTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.legalEntities
          >['pciQuestionnaires']['generatePciTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['generatePciTemplates']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['generatePciTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .pciQuestionnaires.generatePciTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdPciQuestionnairesGeneratePciTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['generatePciTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.legalEntities
                >['pciQuestionnaires']['generatePciTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['generatePciTemplates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['generatePciTemplates']['post']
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
    getPostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesMutationOptions<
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

export function getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesMutationKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/pciQuestionnaires/signPciTemplates',
    'POST',
  ] as const
}

export function getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .pciQuestionnaires.signPciTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdPciQuestionnairesSignPciTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signPciTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.legalEntities
                >['pciQuestionnaires']['signPciTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['signPciTemplates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['signPciTemplates']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdPciQuestionnairesSignPciTemplatesMutationOptions<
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

export function getPostLegalEntitiesIdPciQuestionnairesSigningRequiredMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/pciQuestionnaires/signingRequired', 'POST'] as const
}

export function getPostLegalEntitiesIdPciQuestionnairesSigningRequiredMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdPciQuestionnairesSigningRequiredMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .pciQuestionnaires.signingRequired.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdPciQuestionnairesSigningRequired<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.legalEntities>['pciQuestionnaires']['signingRequired']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.legalEntities
                >['pciQuestionnaires']['signingRequired']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['signingRequired']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.legalEntities
              >['pciQuestionnaires']['signingRequired']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdPciQuestionnairesSigningRequiredMutationOptions<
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

export function getLegalEntitiesIdPciQuestionnairesPciidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>[0]
  >,
) {
  return [
    'legalEntities',
    '/legalEntities/{id}/pciQuestionnaires/{pciid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getLegalEntitiesIdPciQuestionnairesPciidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLegalEntitiesIdPciQuestionnairesPciidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .pciQuestionnaires(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLegalEntitiesIdPciQuestionnairesPciid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLegalEntitiesIdPciQuestionnairesPciidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.legalEntities>['pciQuestionnaires']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLegalEntitiesIdPciQuestionnairesPciidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .legalEntities(toValue(params))
          .pciQuestionnaires(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/setTaxElectronicDeliveryConsent', 'POST'] as const
}

export function getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .setTaxElectronicDeliveryConsent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdSetTaxElectronicDeliveryConsent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['setTaxElectronicDeliveryConsent']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdSetTaxElectronicDeliveryConsentMutationOptions<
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

export function getPostLegalEntitiesIdTermsOfServiceMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/termsOfService', 'POST'] as const
}

export function getPostLegalEntitiesIdTermsOfServiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[0]
      options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdTermsOfServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .termsOfService.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdTermsOfService<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.legalEntities>['termsOfService']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['termsOfService']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdTermsOfServiceMutationOptions<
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

export function getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidMutationKey() {
  return [
    'legalEntities',
    '/legalEntities/{id}/termsOfService/{termsofservicedocumentid}',
    'PATCH',
  ] as const
}

export function getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.legalEntities>['termsOfService']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .termsOfService(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.legalEntities>['termsOfService']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.legalEntities>['termsOfService']>['patch']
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
    getPatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidMutationOptions<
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

export function getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
) {
  return [
    'legalEntities',
    '/legalEntities/{id}/termsOfServiceAcceptanceInfos',
    toValue(params),
  ] as const
}

export function getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: Parameters<
    ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .termsOfServiceAcceptanceInfos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLegalEntitiesIdTermsOfServiceAcceptanceInfos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.legalEntities>['termsOfServiceAcceptanceInfos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLegalEntitiesIdTermsOfServiceAcceptanceInfosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .legalEntities(toValue(params))
          .termsOfServiceAcceptanceInfos.get({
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

export function getLegalEntitiesIdTermsOfServiceStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
) {
  return ['legalEntities', '/legalEntities/{id}/termsOfServiceStatus', toValue(params)] as const
}

export function getLegalEntitiesIdTermsOfServiceStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>[0],
) {
  return {
    queryKey: computed(() => getLegalEntitiesIdTermsOfServiceStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .termsOfServiceStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLegalEntitiesIdTermsOfServiceStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLegalEntitiesIdTermsOfServiceStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.legalEntities>['termsOfServiceStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLegalEntitiesIdTermsOfServiceStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .legalEntities(toValue(params))
          .termsOfServiceStatus.get({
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

export function getThemesQueryKey() {
  return ['themes', '/themes'] as const
}

export function getThemesQueryOptions(options?: Parameters<typeof client.themes.get>[0]) {
  return {
    queryKey: getThemesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.themes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useThemes<
  TData = Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.themes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.themes.get>>, { error: null }>['data'],
          ReturnType<typeof getThemesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.themes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getThemesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.themes.get({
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

export function getThemesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.themes>[0]>) {
  return ['themes', '/themes/{id}', toValue(params)] as const
}

export function getThemesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.themes>[0]>,
  options?: Parameters<ReturnType<typeof client.themes>['get']>[0],
) {
  return {
    queryKey: computed(() => getThemesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .themes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.themes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.themes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThemesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.themes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThemesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .themes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTransferInstrumentsMutationKey() {
  return ['transferInstruments', '/transferInstruments', 'POST'] as const
}

export function getPostTransferInstrumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transferInstruments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transferInstruments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transferInstruments.post>[0]
      options?: Parameters<typeof client.transferInstruments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransferInstrumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transferInstruments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransferInstruments<
  TError = Exclude<Awaited<ReturnType<typeof client.transferInstruments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transferInstruments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transferInstruments.post>[0]
            options?: Parameters<typeof client.transferInstruments.post>[1]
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
  const mutationDefaults = getPostTransferInstrumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransferInstrumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transferInstruments>[0]>,
) {
  return ['transferInstruments', '/transferInstruments/{id}', toValue(params)] as const
}

export function getTransferInstrumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transferInstruments>[0]>,
  options?: Parameters<ReturnType<typeof client.transferInstruments>['get']>[0],
) {
  return {
    queryKey: computed(() => getTransferInstrumentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .transferInstruments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransferInstrumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transferInstruments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransferInstrumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transferInstruments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransferInstrumentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .transferInstruments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTransferInstrumentsIdMutationKey() {
  return ['transferInstruments', '/transferInstruments/{id}', 'DELETE'] as const
}

export function getDeleteTransferInstrumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transferInstruments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransferInstrumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .transferInstruments(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransferInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transferInstruments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.transferInstruments>['delete']>[1]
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
  const mutationDefaults = getDeleteTransferInstrumentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTransferInstrumentsIdMutationKey() {
  return ['transferInstruments', '/transferInstruments/{id}', 'PATCH'] as const
}

export function getPatchTransferInstrumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.transferInstruments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTransferInstrumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transferInstruments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTransferInstrumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transferInstruments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transferInstruments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.transferInstruments>['patch']>[1]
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
  const mutationDefaults = getPatchTransferInstrumentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostLegalEntitiesIdRequestPeriodicReviewMutationKey() {
  return ['legalEntities', '/legalEntities/{id}/requestPeriodicReview', 'POST'] as const
}

export function getPostLegalEntitiesIdRequestPeriodicReviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLegalEntitiesIdRequestPeriodicReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .legalEntities(toValue(params))
        .requestPeriodicReview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLegalEntitiesIdRequestPeriodicReview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.legalEntities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.legalEntities>['requestPeriodicReview']['post']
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
  const mutationDefaults = getPostLegalEntitiesIdRequestPeriodicReviewMutationOptions<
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
