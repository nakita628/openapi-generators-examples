import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getDatasetKey() {
  return ['{dataset}'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDatasetVersionFieldsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{dataset}', '/{dataset}/{version}/fields', params, params2] as const
}

export function getDatasetVersionFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['fields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetVersionFieldsQueryKey>
  >({
    queryKey: getDatasetVersionFieldsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDatasetVersionFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDatasetVersionFieldsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['fields']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDatasetVersionFieldsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDatasetVersionRecordsMutationKey() {
  return ['{dataset}', '/{dataset}/{version}/records', 'POST'] as const
}

export function getPostDatasetVersionRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['records']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['records']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['records']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetVersionRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDatasetVersionRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['records']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['records']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['records']['post']>[1]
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
    const mutationDefaults = getPostDatasetVersionRecordsMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
