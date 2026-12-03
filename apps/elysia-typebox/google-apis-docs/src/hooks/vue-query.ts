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

export function getPostV1DocumentsMutationKey() {
  return ['v1', '/v1/documents', 'POST'] as const
}

export function getPostV1DocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.documents.post>[0]
      options?: Parameters<typeof client.v1.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Documents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.documents.post>[0]
            options?: Parameters<typeof client.v1.documents.post>[1]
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
  const mutationDefaults = getPostV1DocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DocumentsDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/documents/{documentId}', toValue(params), keyArgs] as const
}

export function getV1DocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DocumentsDocumentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DocumentsDocumentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DocumentsDocumentIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
