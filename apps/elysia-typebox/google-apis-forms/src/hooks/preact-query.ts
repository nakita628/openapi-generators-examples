import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1FormsMutationKey() {
  return ['v1', '/v1/forms', 'POST'] as const
}

export function getPostV1FormsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.forms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.forms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.forms.post>[0]
      options?: Parameters<typeof client.v1.forms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FormsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.forms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Forms<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.forms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.forms.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.forms.post>[0]
          options?: Parameters<typeof client.v1.forms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FormsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FormsFormIdQueryKey(params: Parameters<typeof client.v1.forms>[0]) {
  return ['v1', '/v1/forms/{formId}', params] as const
}

export function getV1FormsFormIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: Parameters<ReturnType<typeof client.v1.forms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FormsFormIdQueryKey>
  >({
    queryKey: getV1FormsFormIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .forms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FormsFormId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FormsFormIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FormsFormIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FormsFormId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FormsFormIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FormsFormIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1FormsFormIdResponsesQueryKey(
  params: Parameters<typeof client.v1.forms>[0],
  options?: Parameters<ReturnType<typeof client.v1.forms>['responses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/forms/{formId}/responses', params, keyArgs] as const
}

export function getV1FormsFormIdResponsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: Parameters<ReturnType<typeof client.v1.forms>['responses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FormsFormIdResponsesQueryKey>
  >({
    queryKey: getV1FormsFormIdResponsesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .forms(params)
        .responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FormsFormIdResponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FormsFormIdResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.forms>['responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FormsFormIdResponsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FormsFormIdResponses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.forms>['responses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FormsFormIdResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.forms>['responses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FormsFormIdResponsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FormsFormIdResponsesResponseIdQueryKey(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['responses']>[0],
) {
  return ['v1', '/v1/forms/{formId}/responses/{responseId}', params, params2] as const
}

export function getV1FormsFormIdResponsesResponseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['responses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FormsFormIdResponsesResponseIdQueryKey>
  >({
    queryKey: getV1FormsFormIdResponsesResponseIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .forms(params)
        .responses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FormsFormIdResponsesResponseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['responses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FormsFormIdResponsesResponseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FormsFormIdResponsesResponseIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FormsFormIdResponsesResponseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['responses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FormsFormIdResponsesResponseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['responses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FormsFormIdResponsesResponseIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FormsFormIdWatchesQueryKey(params: Parameters<typeof client.v1.forms>[0]) {
  return ['v1', '/v1/forms/{formId}/watches', params] as const
}

export function getV1FormsFormIdWatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FormsFormIdWatchesQueryKey>
  >({
    queryKey: getV1FormsFormIdWatchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .forms(params)
        .watches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FormsFormIdWatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FormsFormIdWatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FormsFormIdWatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FormsFormIdWatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FormsFormIdWatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FormsFormIdWatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1FormsFormIdWatchesMutationKey() {
  return ['v1', '/v1/forms/{formId}/watches', 'POST'] as const
}

export function getPostV1FormsFormIdWatchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.forms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FormsFormIdWatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.forms(params).watches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FormsFormIdWatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.forms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.forms>['watches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.forms>['watches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FormsFormIdWatchesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1FormsFormIdWatchesWatchIdMutationKey() {
  return ['v1', '/v1/forms/{formId}/watches/{watchId}', 'DELETE'] as const
}

export function getDeleteV1FormsFormIdWatchesWatchIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['watches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FormsFormIdWatchesWatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.forms(params).watches(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FormsFormIdWatchesWatchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.forms>[0],
  params2: Parameters<ReturnType<typeof client.v1.forms>['watches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.forms>['watches']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1FormsFormIdWatchesWatchIdMutationOptions<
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
