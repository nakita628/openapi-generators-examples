import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostV1Documents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.documents.post>[0]
            options?: Parameters<typeof client.v1.documents.post>[1]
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
    const mutationDefaults = getPostV1DocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1DocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.v1.documents>[0],
  options?: Parameters<ReturnType<typeof client.v1.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/documents/{documentId}', params, keyArgs] as const
}

export function getV1DocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.documents>[0],
  options?: Parameters<ReturnType<typeof client.v1.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DocumentsDocumentIdQueryKey>
  >({
    queryKey: getV1DocumentsDocumentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1DocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.documents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DocumentsDocumentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.documents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DocumentsDocumentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
