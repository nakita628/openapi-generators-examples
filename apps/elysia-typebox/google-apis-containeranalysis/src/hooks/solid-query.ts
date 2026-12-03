import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1NameQueryKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{name}', params] as const
}

export function getV1beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameQueryKey>
  >({
    queryKey: getV1beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1NameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1beta1NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'DELETE'] as const
}

export function getDeleteV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1beta1NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PATCH'] as const
}

export function getPatchV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV1beta1NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1beta1NameNotesQueryKey(params: Parameters<typeof client.v1beta1>[0]) {
  return ['v1beta1', '/v1beta1/{name}/notes', params] as const
}

export function getV1beta1NameNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameNotesQueryKey>
  >({
    queryKey: getV1beta1NameNotesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1NameNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1NameNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1beta1NameNotesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1beta1NameOccurrencesQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/occurrences', params, keyArgs] as const
}

export function getV1beta1NameOccurrencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1NameOccurrencesQueryKey>
  >({
    queryKey: getV1beta1NameOccurrencesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .occurrences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1NameOccurrences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1NameOccurrencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1NameOccurrencesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1beta1ParentNotesQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/notes', params, keyArgs] as const
}

export function getV1beta1ParentNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentNotesQueryKey>
  >({
    queryKey: getV1beta1ParentNotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .notes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1ParentNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1ParentNotesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['notes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1ParentNotesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1beta1ParentNotesMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/notes', 'POST'] as const
}

export function getPostV1beta1ParentNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['notes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['notes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1ParentNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1>['notes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['notes']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1beta1ParentNotesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1beta1ParentNotesBatchCreateMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/notes:batchCreate', 'POST'] as const
}

export function getPostV1beta1ParentNotesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes:batchCreate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes:batchCreate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['notes:batchCreate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['notes:batchCreate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentNotesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params)['notes:batchCreate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1ParentNotesBatchCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes:batchCreate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['notes:batchCreate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1>['notes:batchCreate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['notes:batchCreate']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1beta1ParentNotesBatchCreateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1beta1ParentOccurrencesQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/occurrences', params, keyArgs] as const
}

export function getV1beta1ParentOccurrencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentOccurrencesQueryKey>
  >({
    queryKey: getV1beta1ParentOccurrencesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        .occurrences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1ParentOccurrences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1ParentOccurrencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1ParentOccurrencesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1beta1ParentOccurrencesMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/occurrences', 'POST'] as const
}

export function getPostV1beta1ParentOccurrencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentOccurrencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(params).occurrences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1ParentOccurrences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1beta1ParentOccurrencesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1beta1ParentOccurrencesBatchCreateMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/occurrences:batchCreate', 'POST'] as const
}

export function getPostV1beta1ParentOccurrencesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['occurrences:batchCreate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['occurrences:batchCreate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['occurrences:batchCreate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['occurrences:batchCreate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentOccurrencesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['occurrences:batchCreate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1ParentOccurrencesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['occurrences:batchCreate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta1>['occurrences:batchCreate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1beta1>['occurrences:batchCreate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta1>['occurrences:batchCreate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1beta1ParentOccurrencesBatchCreateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1beta1ParentOccurrencesVulnerabilitySummaryQueryKey(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/occurrences:vulnerabilitySummary', params, keyArgs] as const
}

export function getV1beta1ParentOccurrencesVulnerabilitySummaryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1beta1ParentOccurrencesVulnerabilitySummaryQueryKey>
  >({
    queryKey: getV1beta1ParentOccurrencesVulnerabilitySummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta1(params)
        ['occurrences:vulnerabilitySummary'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV1beta1ParentOccurrencesVulnerabilitySummary<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1beta1ParentOccurrencesVulnerabilitySummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta1>['occurrences:vulnerabilitySummary']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1beta1ParentOccurrencesVulnerabilitySummaryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
