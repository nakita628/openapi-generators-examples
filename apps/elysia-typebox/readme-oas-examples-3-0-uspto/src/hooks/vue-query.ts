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

export function getDatasetKey() {
  return ['{dataset}'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getDatasetVersionFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return ['{dataset}', '/{dataset}/{version}/fields', toValue(params), toValue(params2)] as const
}

export function getDatasetVersionFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['fields']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatasetVersionFieldsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetVersionFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['fields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatasetVersionFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatasetVersionFieldsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).fields.get({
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

export function getPostDatasetVersionRecordsMutationKey() {
  return ['{dataset}', '/{dataset}/{version}/records', 'POST'] as const
}

export function getPostDatasetVersionRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).records.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetVersionRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasetVersionRecordsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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
