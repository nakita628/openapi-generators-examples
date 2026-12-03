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

export function getApiKey() {
  return ['api'] as const
}

export function getApiClientAllQueryKey() {
  return ['api', '/api/client/all'] as const
}

export function getApiClientAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.client.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.all.get>>['error'], null>,
>(options: Parameters<typeof client.api.client.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClientAllQueryKey>
  >({
    queryKey: getApiClientAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.client.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiClientAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.client.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.client.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiClientAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.client.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiClientAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiClientAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.client.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.client.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiClientAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.client.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiClientAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiClientCandeleteQueryKey(
  options: Parameters<typeof client.api.client.candelete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/client/candelete', keyArgs] as const
}

export function getApiClientCandeleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.client.candelete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.candelete.get>>['error'], null>,
>(options: Parameters<typeof client.api.client.candelete.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.candelete.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClientCandeleteQueryKey>
  >({
    queryKey: getApiClientCandeleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.client.candelete.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiClientCandelete<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.client.candelete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.candelete.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.client.candelete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClientCandeleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.client.candelete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiClientCandeleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiClientCandelete<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.client.candelete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.candelete.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.client.candelete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClientCandeleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.client.candelete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiClientCandeleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiClientDeleteMutationKey() {
  return ['api', '/api/client/delete', 'POST'] as const
}

export function getPostApiClientDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.client.delete.post>[0]
      options: Parameters<typeof client.api.client.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.client.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiClientDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.client.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.client.delete.post>[0]
          options: Parameters<typeof client.api.client.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiClientDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiClientDetailsQueryKey(
  options: Parameters<typeof client.api.client.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/client/details', keyArgs] as const
}

export function getApiClientDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.client.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.details.get>>['error'], null>,
>(options: Parameters<typeof client.api.client.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClientDetailsQueryKey>
  >({
    queryKey: getApiClientDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.client.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiClientDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.client.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.client.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiClientDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.client.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiClientDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiClientDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.client.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.client.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiClientDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.client.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiClientDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiClientNewMutationKey() {
  return ['api', '/api/client/new', 'POST'] as const
}

export function getPostApiClientNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.client.new.post>[0]
      options: Parameters<typeof client.api.client.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.client.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiClientNew<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.client.new.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.client.new.post>[0]
          options: Parameters<typeof client.api.client.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiClientNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiClientUpdateMutationKey() {
  return ['api', '/api/client/update', 'POST'] as const
}

export function getPostApiClientUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.client.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.client.update.post>[0]
      options: Parameters<typeof client.api.client.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClientUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.client.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiClientUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.client.update.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.client.update.post>[0]
          options: Parameters<typeof client.api.client.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiClientUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEstimationAllQueryKey(
  options: Parameters<typeof client.api.estimation.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/estimation/all', keyArgs] as const
}

export function getApiEstimationAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.all.get>>['error'], null>,
>(options: Parameters<typeof client.api.estimation.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.estimation.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEstimationAllQueryKey>
  >({
    queryKey: getApiEstimationAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.estimation.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEstimationAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.estimation.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEstimationAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.estimation.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiEstimationAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEstimationAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.estimation.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEstimationAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.estimation.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiEstimationAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEstimationChangestatusMutationKey() {
  return ['api', '/api/estimation/changestatus', 'POST'] as const
}

export function getPostApiEstimationChangestatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.estimation.changestatus.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.estimation.changestatus.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.estimation.changestatus.post>[0]
      options: Parameters<typeof client.api.estimation.changestatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEstimationChangestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.estimation.changestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEstimationChangestatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.estimation.changestatus.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.changestatus.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.estimation.changestatus.post>[0]
          options: Parameters<typeof client.api.estimation.changestatus.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEstimationChangestatusMutationOptions<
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

export function getPostApiEstimationConvertMutationKey() {
  return ['api', '/api/estimation/convert', 'POST'] as const
}

export function getPostApiEstimationConvertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.estimation.convert.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.estimation.convert.post>[0]
      options: Parameters<typeof client.api.estimation.convert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEstimationConvertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.estimation.convert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEstimationConvert<
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.convert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.convert.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.estimation.convert.post>[0]
          options: Parameters<typeof client.api.estimation.convert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEstimationConvertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEstimationDeleteMutationKey() {
  return ['api', '/api/estimation/delete', 'POST'] as const
}

export function getPostApiEstimationDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.estimation.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.estimation.delete.post>[0]
      options: Parameters<typeof client.api.estimation.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEstimationDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.estimation.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEstimationDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.estimation.delete.post>[0]
          options: Parameters<typeof client.api.estimation.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEstimationDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEstimationDetailsQueryKey(
  options: Parameters<typeof client.api.estimation.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/estimation/details', keyArgs] as const
}

export function getApiEstimationDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.details.get>>['error'], null>,
>(options: Parameters<typeof client.api.estimation.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.estimation.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEstimationDetailsQueryKey>
  >({
    queryKey: getApiEstimationDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.estimation.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEstimationDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEstimationDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.estimation.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiEstimationDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEstimationDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEstimationDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.estimation.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiEstimationDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEstimationNewMutationKey() {
  return ['api', '/api/estimation/new', 'POST'] as const
}

export function getPostApiEstimationNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.estimation.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.estimation.new.post>[0]
      options: Parameters<typeof client.api.estimation.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEstimationNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.estimation.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEstimationNew<
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.new.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.estimation.new.post>[0]
          options: Parameters<typeof client.api.estimation.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEstimationNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiEstimationSendtoclientMutationKey() {
  return ['api', '/api/estimation/sendtoclient', 'POST'] as const
}

export function getPostApiEstimationSendtoclientMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.estimation.sendtoclient.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.estimation.sendtoclient.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.estimation.sendtoclient.post>[0]
      options: Parameters<typeof client.api.estimation.sendtoclient.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEstimationSendtoclientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.estimation.sendtoclient.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEstimationSendtoclient<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.estimation.sendtoclient.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.sendtoclient.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.estimation.sendtoclient.post>[0]
          options: Parameters<typeof client.api.estimation.sendtoclient.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEstimationSendtoclientMutationOptions<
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

export function getApiEstimationStatusQueryKey(
  options: Parameters<typeof client.api.estimation.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/estimation/status', keyArgs] as const
}

export function getApiEstimationStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.status.get>>['error'], null>,
>(options: Parameters<typeof client.api.estimation.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.estimation.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEstimationStatusQueryKey>
  >({
    queryKey: getApiEstimationStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.estimation.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEstimationStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEstimationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.estimation.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiEstimationStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEstimationStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEstimationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.estimation.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiEstimationStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiEstimationUpdateMutationKey() {
  return ['api', '/api/estimation/update', 'POST'] as const
}

export function getPostApiEstimationUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.estimation.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.estimation.update.post>[0]
      options: Parameters<typeof client.api.estimation.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEstimationUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.estimation.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEstimationUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.estimation.update.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.estimation.update.post>[0]
          options: Parameters<typeof client.api.estimation.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiEstimationUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEstimationUriQueryKey(
  options: Parameters<typeof client.api.estimation.uri.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/estimation/uri', keyArgs] as const
}

export function getApiEstimationUriQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.uri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.uri.get>>['error'], null>,
>(options: Parameters<typeof client.api.estimation.uri.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.estimation.uri.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEstimationUriQueryKey>
  >({
    queryKey: getApiEstimationUriQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.estimation.uri.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEstimationUri<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.uri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.uri.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.estimation.uri.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEstimationUriQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.estimation.uri.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiEstimationUriQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEstimationUri<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.estimation.uri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.estimation.uri.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.estimation.uri.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEstimationUriQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.estimation.uri.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiEstimationUriQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiGeneralCountriesQueryKey() {
  return ['api', '/api/general/countries'] as const
}

export function getApiGeneralCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.countries.get>>['error'], null>,
>(options: Parameters<typeof client.api.general.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.general.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGeneralCountriesQueryKey>
  >({
    queryKey: getApiGeneralCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.general.countries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiGeneralCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.countries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.general.countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGeneralCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.general.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiGeneralCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGeneralCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.countries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.general.countries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGeneralCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.general.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiGeneralCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiGeneralCurrenciesQueryKey() {
  return ['api', '/api/general/currencies'] as const
}

export function getApiGeneralCurrenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.currencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.currencies.get>>['error'], null>,
>(options: Parameters<typeof client.api.general.currencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.general.currencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGeneralCurrenciesQueryKey>
  >({
    queryKey: getApiGeneralCurrenciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.general.currencies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiGeneralCurrencies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.currencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.currencies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.general.currencies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGeneralCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.general.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiGeneralCurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGeneralCurrencies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.currencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.currencies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.general.currencies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGeneralCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.general.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiGeneralCurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiGeneralDateformatsQueryKey() {
  return ['api', '/api/general/dateformats'] as const
}

export function getApiGeneralDateformatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.dateformats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.dateformats.get>>['error'], null>,
>(options: Parameters<typeof client.api.general.dateformats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.general.dateformats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGeneralDateformatsQueryKey>
  >({
    queryKey: getApiGeneralDateformatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.general.dateformats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiGeneralDateformats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.dateformats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.dateformats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.general.dateformats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGeneralDateformatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.general.dateformats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiGeneralDateformatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGeneralDateformats<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.dateformats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.dateformats.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.general.dateformats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGeneralDateformatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.general.dateformats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiGeneralDateformatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiGeneralUilanguagesQueryKey() {
  return ['api', '/api/general/uilanguages'] as const
}

export function getApiGeneralUilanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.uilanguages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.uilanguages.get>>['error'], null>,
>(options: Parameters<typeof client.api.general.uilanguages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.general.uilanguages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGeneralUilanguagesQueryKey>
  >({
    queryKey: getApiGeneralUilanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.general.uilanguages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiGeneralUilanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.uilanguages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.uilanguages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.general.uilanguages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGeneralUilanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.general.uilanguages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiGeneralUilanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiGeneralUilanguages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.general.uilanguages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.general.uilanguages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.general.uilanguages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiGeneralUilanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.general.uilanguages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiGeneralUilanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiInvoiceAllQueryKey(
  options: Parameters<typeof client.api.invoice.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoice/all', keyArgs] as const
}

export function getApiInvoiceAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.all.get>>['error'], null>,
>(options: Parameters<typeof client.api.invoice.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoice.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoiceAllQueryKey>
  >({
    queryKey: getApiInvoiceAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invoice.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoiceAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiInvoiceAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvoiceAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiInvoiceAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiInvoiceAllcategoriesQueryKey(
  options: Parameters<typeof client.api.invoice.allcategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoice/allcategories', keyArgs] as const
}

export function getApiInvoiceAllcategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>['error'], null>,
>(options: Parameters<typeof client.api.invoice.allcategories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoiceAllcategoriesQueryKey>
  >({
    queryKey: getApiInvoiceAllcategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invoice.allcategories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoiceAllcategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceAllcategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.allcategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiInvoiceAllcategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvoiceAllcategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.allcategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceAllcategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.allcategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiInvoiceAllcategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInvoiceChangestatusMutationKey() {
  return ['api', '/api/invoice/changestatus', 'POST'] as const
}

export function getPostApiInvoiceChangestatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.changestatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.invoice.changestatus.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.changestatus.post>[0]
      options: Parameters<typeof client.api.invoice.changestatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceChangestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.changestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceChangestatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.changestatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.changestatus.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.changestatus.post>[0]
          options: Parameters<typeof client.api.invoice.changestatus.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceChangestatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiInvoiceDeleteMutationKey() {
  return ['api', '/api/invoice/delete', 'POST'] as const
}

export function getPostApiInvoiceDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoice.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.delete.post>[0]
      options: Parameters<typeof client.api.invoice.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.delete.post>[0]
          options: Parameters<typeof client.api.invoice.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiInvoiceDeletecategoryMutationKey() {
  return ['api', '/api/invoice/deletecategory', 'POST'] as const
}

export function getPostApiInvoiceDeletecategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.invoice.deletecategory.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.invoice.deletecategory.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.deletecategory.post>[0]
      options: Parameters<typeof client.api.invoice.deletecategory.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceDeletecategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.deletecategory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceDeletecategory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.invoice.deletecategory.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.deletecategory.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.deletecategory.post>[0]
          options: Parameters<typeof client.api.invoice.deletecategory.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceDeletecategoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvoiceDetailsQueryKey(
  options: Parameters<typeof client.api.invoice.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoice/details', keyArgs] as const
}

export function getApiInvoiceDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.details.get>>['error'], null>,
>(options: Parameters<typeof client.api.invoice.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoice.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoiceDetailsQueryKey>
  >({
    queryKey: getApiInvoiceDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invoice.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoiceDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiInvoiceDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvoiceDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiInvoiceDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInvoiceNewMutationKey() {
  return ['api', '/api/invoice/new', 'POST'] as const
}

export function getPostApiInvoiceNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoice.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.new.post>[0]
      options: Parameters<typeof client.api.invoice.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceNew<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.new.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.new.post>[0]
          options: Parameters<typeof client.api.invoice.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiInvoiceNewcategoryMutationKey() {
  return ['api', '/api/invoice/newcategory', 'POST'] as const
}

export function getPostApiInvoiceNewcategoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.newcategory.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.invoice.newcategory.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.newcategory.post>[0]
      options: Parameters<typeof client.api.invoice.newcategory.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceNewcategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.newcategory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceNewcategory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.newcategory.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.newcategory.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.newcategory.post>[0]
          options: Parameters<typeof client.api.invoice.newcategory.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceNewcategoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvoicePdfQueryKey(
  options: Parameters<typeof client.api.invoice.pdf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoice/pdf', keyArgs] as const
}

export function getApiInvoicePdfQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>['error'], null>,
>(options: Parameters<typeof client.api.invoice.pdf.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoicePdfQueryKey>
  >({
    queryKey: getApiInvoicePdfQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invoice.pdf.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoicePdf<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicePdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.pdf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiInvoicePdfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvoicePdf<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.pdf.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoicePdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.pdf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiInvoicePdfQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInvoiceSendtoaccountantMutationKey() {
  return ['api', '/api/invoice/sendtoaccountant', 'POST'] as const
}

export function getPostApiInvoiceSendtoaccountantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.invoice.sendtoaccountant.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.invoice.sendtoaccountant.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.sendtoaccountant.post>[0]
      options: Parameters<typeof client.api.invoice.sendtoaccountant.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceSendtoaccountantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.sendtoaccountant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceSendtoaccountant<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.invoice.sendtoaccountant.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.sendtoaccountant.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.sendtoaccountant.post>[0]
          options: Parameters<typeof client.api.invoice.sendtoaccountant.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceSendtoaccountantMutationOptions<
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

export function getPostApiInvoiceSendtoclientMutationKey() {
  return ['api', '/api/invoice/sendtoclient', 'POST'] as const
}

export function getPostApiInvoiceSendtoclientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.sendtoclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.invoice.sendtoclient.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.sendtoclient.post>[0]
      options: Parameters<typeof client.api.invoice.sendtoclient.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceSendtoclientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.sendtoclient.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceSendtoclient<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.sendtoclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.sendtoclient.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.sendtoclient.post>[0]
          options: Parameters<typeof client.api.invoice.sendtoclient.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceSendtoclientMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvoiceStatusQueryKey(
  options: Parameters<typeof client.api.invoice.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoice/status', keyArgs] as const
}

export function getApiInvoiceStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.status.get>>['error'], null>,
>(options: Parameters<typeof client.api.invoice.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoice.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoiceStatusQueryKey>
  >({
    queryKey: getApiInvoiceStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invoice.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoiceStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiInvoiceStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvoiceStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.invoice.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiInvoiceStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiInvoiceUpdateMutationKey() {
  return ['api', '/api/invoice/update', 'POST'] as const
}

export function getPostApiInvoiceUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoice.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.update.post>[0]
      options: Parameters<typeof client.api.invoice.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.update.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.update.post>[0]
          options: Parameters<typeof client.api.invoice.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiInvoiceUpdatecategoryMutationKey() {
  return ['api', '/api/invoice/updatecategory', 'POST'] as const
}

export function getPostApiInvoiceUpdatecategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.invoice.updatecategory.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.invoice.updatecategory.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.invoice.updatecategory.post>[0]
      options: Parameters<typeof client.api.invoice.updatecategory.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInvoiceUpdatecategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.invoice.updatecategory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInvoiceUpdatecategory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.invoice.updatecategory.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.invoice.updatecategory.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.invoice.updatecategory.post>[0]
          options: Parameters<typeof client.api.invoice.updatecategory.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInvoiceUpdatecategoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInvoiceUriQueryKey(
  options: Parameters<typeof client.api.invoice.uri.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoice/uri', keyArgs] as const
}

export function getApiInvoiceUriQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.uri.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.uri.get>>['error'], null>,
>(options: Parameters<typeof client.api.invoice.uri.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.invoice.uri.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInvoiceUriQueryKey>
  >({
    queryKey: getApiInvoiceUriQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.invoice.uri.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiInvoiceUri<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.uri.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.uri.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.uri.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceUriQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.uri.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiInvoiceUriQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiInvoiceUri<
  TData = Extract<Awaited<ReturnType<typeof client.api.invoice.uri.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoice.uri.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.invoice.uri.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInvoiceUriQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.invoice.uri.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiInvoiceUriQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiOrderAllQueryKey(options: Parameters<typeof client.api.order.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/order/all', keyArgs] as const
}

export function getApiOrderAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.order.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.all.get>>['error'], null>,
>(options: Parameters<typeof client.api.order.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.order.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrderAllQueryKey>
  >({
    queryKey: getApiOrderAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.order.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrderAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.order.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.order.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrderAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.order.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiOrderAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOrderAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.order.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.order.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrderAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.order.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiOrderAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiOrderChangeshippingdetailsMutationKey() {
  return ['api', '/api/order/changeshippingdetails', 'POST'] as const
}

export function getPostApiOrderChangeshippingdetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.order.changeshippingdetails.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.order.changeshippingdetails.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.order.changeshippingdetails.post>[0]
      options: Parameters<typeof client.api.order.changeshippingdetails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrderChangeshippingdetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.order.changeshippingdetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrderChangeshippingdetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.order.changeshippingdetails.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.order.changeshippingdetails.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.order.changeshippingdetails.post>[0]
          options: Parameters<typeof client.api.order.changeshippingdetails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOrderChangeshippingdetailsMutationOptions<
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

export function getPostApiOrderChangestatusMutationKey() {
  return ['api', '/api/order/changestatus', 'POST'] as const
}

export function getPostApiOrderChangestatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.changestatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.order.changestatus.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.order.changestatus.post>[0]
      options: Parameters<typeof client.api.order.changestatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrderChangestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.order.changestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrderChangestatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.changestatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.order.changestatus.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.order.changestatus.post>[0]
          options: Parameters<typeof client.api.order.changestatus.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOrderChangestatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiOrderDeleteMutationKey() {
  return ['api', '/api/order/delete', 'POST'] as const
}

export function getPostApiOrderDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.order.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.order.delete.post>[0]
      options: Parameters<typeof client.api.order.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrderDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.order.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrderDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.order.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.order.delete.post>[0]
          options: Parameters<typeof client.api.order.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOrderDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOrderDetailsQueryKey(
  options: Parameters<typeof client.api.order.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/order/details', keyArgs] as const
}

export function getApiOrderDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.order.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.details.get>>['error'], null>,
>(options: Parameters<typeof client.api.order.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.order.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOrderDetailsQueryKey>
  >({
    queryKey: getApiOrderDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.order.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiOrderDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.order.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.order.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrderDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.order.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiOrderDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiOrderDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.order.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.order.details.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOrderDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.order.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiOrderDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiOrderNewMutationKey() {
  return ['api', '/api/order/new', 'POST'] as const
}

export function getPostApiOrderNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.order.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.order.new.post>[0]
      options: Parameters<typeof client.api.order.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrderNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.order.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrderNew<
  TError = Exclude<Awaited<ReturnType<typeof client.api.order.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.order.new.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.order.new.post>[0]
          options: Parameters<typeof client.api.order.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiOrderNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPaymentSupportedQueryKey() {
  return ['api', '/api/payment/supported'] as const
}

export function getApiPaymentSupportedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment.supported.get>>['error'], null>,
>(options: Parameters<typeof client.api.payment.supported.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.payment.supported.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentSupportedQueryKey>
  >({
    queryKey: getApiPaymentSupportedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.payment.supported.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment.supported.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.payment.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiPaymentSupportedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentSupported<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.payment.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment.supported.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.payment.supported.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentSupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.payment.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiPaymentSupportedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPaymentlinkAllQueryKey(
  options: Parameters<typeof client.api.paymentlink.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/paymentlink/all', keyArgs] as const
}

export function getApiPaymentlinkAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.paymentlink.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.all.get>>['error'], null>,
>(options: Parameters<typeof client.api.paymentlink.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.paymentlink.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentlinkAllQueryKey>
  >({
    queryKey: getApiPaymentlinkAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.paymentlink.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentlinkAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.paymentlink.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.paymentlink.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentlinkAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.paymentlink.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiPaymentlinkAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentlinkAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.paymentlink.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.paymentlink.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentlinkAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.paymentlink.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiPaymentlinkAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiPaymentlinkDeleteMutationKey() {
  return ['api', '/api/paymentlink/delete', 'POST'] as const
}

export function getPostApiPaymentlinkDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.paymentlink.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.paymentlink.delete.post>[0]
      options: Parameters<typeof client.api.paymentlink.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPaymentlinkDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.paymentlink.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPaymentlinkDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.paymentlink.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.paymentlink.delete.post>[0]
          options: Parameters<typeof client.api.paymentlink.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPaymentlinkDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPaymentlinkNewMutationKey() {
  return ['api', '/api/paymentlink/new', 'POST'] as const
}

export function getPostApiPaymentlinkNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.paymentlink.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.paymentlink.new.post>[0]
      options: Parameters<typeof client.api.paymentlink.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPaymentlinkNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.paymentlink.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPaymentlinkNew<
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.paymentlink.new.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.paymentlink.new.post>[0]
          options: Parameters<typeof client.api.paymentlink.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPaymentlinkNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPaymentlinkUriQueryKey(
  options: Parameters<typeof client.api.paymentlink.uri.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/paymentlink/uri', keyArgs] as const
}

export function getApiPaymentlinkUriQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>['error'], null>,
>(options: Parameters<typeof client.api.paymentlink.uri.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPaymentlinkUriQueryKey>
  >({
    queryKey: getApiPaymentlinkUriQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.paymentlink.uri.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPaymentlinkUri<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentlinkUriQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.paymentlink.uri.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiPaymentlinkUriQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPaymentlinkUri<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.paymentlink.uri.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPaymentlinkUriQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.paymentlink.uri.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiPaymentlinkUriQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiProductAllQueryKey(
  options: Parameters<typeof client.api.product.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/product/all', keyArgs] as const
}

export function getApiProductAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.product.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.all.get>>['error'], null>,
>(options: Parameters<typeof client.api.product.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.product.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProductAllQueryKey>
  >({
    queryKey: getApiProductAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.product.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProductAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.product.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.product.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProductAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.product.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiProductAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProductAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.product.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.product.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProductAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.product.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiProductAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiProductDeleteMutationKey() {
  return ['api', '/api/product/delete', 'POST'] as const
}

export function getPostApiProductDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.product.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.product.delete.post>[0]
      options: Parameters<typeof client.api.product.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProductDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.product.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProductDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.product.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.product.delete.post>[0]
          options: Parameters<typeof client.api.product.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProductDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProductDetailsQueryKey(
  options: Parameters<typeof client.api.product.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/product/details', keyArgs] as const
}

export function getApiProductDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.product.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.details.get>>['error'], null>,
>(options: Parameters<typeof client.api.product.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.product.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProductDetailsQueryKey>
  >({
    queryKey: getApiProductDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.product.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiProductDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.product.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.product.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProductDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.product.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiProductDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiProductDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.product.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.product.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProductDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.product.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiProductDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiProductNewMutationKey() {
  return ['api', '/api/product/new', 'POST'] as const
}

export function getPostApiProductNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.product.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.product.new.post>[0]
      options: Parameters<typeof client.api.product.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProductNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.product.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProductNew<
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.product.new.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.product.new.post>[0]
          options: Parameters<typeof client.api.product.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProductNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiProductUpdateMutationKey() {
  return ['api', '/api/product/update', 'POST'] as const
}

export function getPostApiProductUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.product.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.product.update.post>[0]
      options: Parameters<typeof client.api.product.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProductUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.product.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProductUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.product.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.product.update.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.product.update.post>[0]
          options: Parameters<typeof client.api.product.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiProductUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTaxAllQueryKey() {
  return ['api', '/api/tax/all'] as const
}

export function getApiTaxAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tax.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.all.get>>['error'], null>,
>(options: Parameters<typeof client.api.tax.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tax.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaxAllQueryKey>
  >({
    queryKey: getApiTaxAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tax.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTaxAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.tax.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tax.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaxAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.tax.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiTaxAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTaxAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.tax.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tax.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaxAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.tax.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiTaxAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTaxDeleteMutationKey() {
  return ['api', '/api/tax/delete', 'POST'] as const
}

export function getPostApiTaxDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tax.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tax.delete.post>[0]
      options: Parameters<typeof client.api.tax.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaxDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tax.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTaxDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tax.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.tax.delete.post>[0]
          options: Parameters<typeof client.api.tax.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTaxDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTaxNewMutationKey() {
  return ['api', '/api/tax/new', 'POST'] as const
}

export function getPostApiTaxNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tax.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tax.new.post>[0]
      options: Parameters<typeof client.api.tax.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaxNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tax.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTaxNew<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tax.new.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.tax.new.post>[0]
          options: Parameters<typeof client.api.tax.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTaxNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiTaxUpdateMutationKey() {
  return ['api', '/api/tax/update', 'POST'] as const
}

export function getPostApiTaxUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tax.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.tax.update.post>[0]
      options: Parameters<typeof client.api.tax.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaxUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tax.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTaxUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tax.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tax.update.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.tax.update.post>[0]
          options: Parameters<typeof client.api.tax.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTaxUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWorktypeAllQueryKey() {
  return ['api', '/api/worktype/all'] as const
}

export function getApiWorktypeAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.worktype.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.all.get>>['error'], null>,
>(options: Parameters<typeof client.api.worktype.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.worktype.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorktypeAllQueryKey>
  >({
    queryKey: getApiWorktypeAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.worktype.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWorktypeAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.worktype.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.worktype.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorktypeAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.worktype.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiWorktypeAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWorktypeAll<
  TData = Extract<Awaited<ReturnType<typeof client.api.worktype.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.worktype.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorktypeAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.worktype.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiWorktypeAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiWorktypeDeleteMutationKey() {
  return ['api', '/api/worktype/delete', 'POST'] as const
}

export function getPostApiWorktypeDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.worktype.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.worktype.delete.post>[0]
      options: Parameters<typeof client.api.worktype.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorktypeDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.worktype.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWorktypeDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.worktype.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.worktype.delete.post>[0]
          options: Parameters<typeof client.api.worktype.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorktypeDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWorktypeDetailsQueryKey(
  options: Parameters<typeof client.api.worktype.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/worktype/details', keyArgs] as const
}

export function getApiWorktypeDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.worktype.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.details.get>>['error'], null>,
>(options: Parameters<typeof client.api.worktype.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.worktype.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorktypeDetailsQueryKey>
  >({
    queryKey: getApiWorktypeDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.worktype.details.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWorktypeDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.worktype.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.worktype.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorktypeDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.worktype.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiWorktypeDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWorktypeDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.worktype.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.details.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.worktype.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorktypeDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.worktype.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiWorktypeDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiWorktypeNewMutationKey() {
  return ['api', '/api/worktype/new', 'POST'] as const
}

export function getPostApiWorktypeNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.worktype.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.worktype.new.post>[0]
      options: Parameters<typeof client.api.worktype.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorktypeNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.worktype.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWorktypeNew<
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.worktype.new.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.worktype.new.post>[0]
          options: Parameters<typeof client.api.worktype.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorktypeNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWorktypeSearchQueryKey(
  options: Parameters<typeof client.api.worktype.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/worktype/search', keyArgs] as const
}

export function getApiWorktypeSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.worktype.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.search.get>>['error'], null>,
>(options: Parameters<typeof client.api.worktype.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.worktype.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorktypeSearchQueryKey>
  >({
    queryKey: getApiWorktypeSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.worktype.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiWorktypeSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.worktype.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.worktype.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorktypeSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.worktype.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiWorktypeSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiWorktypeSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.worktype.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.worktype.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiWorktypeSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.worktype.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiWorktypeSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiWorktypeUpdateMutationKey() {
  return ['api', '/api/worktype/update', 'POST'] as const
}

export function getPostApiWorktypeUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.worktype.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.worktype.update.post>[0]
      options: Parameters<typeof client.api.worktype.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorktypeUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.worktype.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWorktypeUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.worktype.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.worktype.update.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.worktype.update.post>[0]
          options: Parameters<typeof client.api.worktype.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorktypeUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
