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

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV4BoundariesMutationKey() {
  return ['v4', '/v4/boundaries', 'POST'] as const
}

export function getPostV4BoundariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.boundaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.boundaries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.boundaries.post>[0]
      options?: Parameters<typeof client.v4.boundaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4BoundariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.boundaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Boundaries<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.boundaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.boundaries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.boundaries.post>[0]
          options?: Parameters<typeof client.v4.boundaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4BoundariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4BoundariesQueryMutationKey() {
  return ['v4', '/v4/boundaries/query', 'POST'] as const
}

export function getPostV4BoundariesQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.boundaries.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.boundaries.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.boundaries.query.post>[0]
      options?: Parameters<typeof client.v4.boundaries.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4BoundariesQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.boundaries.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4BoundariesQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.boundaries.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.boundaries.query.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.boundaries.query.post>[0]
          options?: Parameters<typeof client.v4.boundaries.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4BoundariesQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4BoundariesBoundaryIdQueryKey(
  params: Parameters<typeof client.v4.boundaries>[0],
) {
  return ['v4', '/v4/boundaries/{boundaryId}', params] as const
}

export function getV4BoundariesBoundaryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.boundaries>[0],
  options?: Parameters<ReturnType<typeof client.v4.boundaries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4BoundariesBoundaryIdQueryKey>
  >({
    queryKey: getV4BoundariesBoundaryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .boundaries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4BoundariesBoundaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.boundaries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4BoundariesBoundaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.boundaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4BoundariesBoundaryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4BoundariesBoundaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.boundaries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4BoundariesBoundaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.boundaries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4BoundariesBoundaryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4ExportsMutationKey() {
  return ['v4', '/v4/exports', 'POST'] as const
}

export function getPostV4ExportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.exports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.exports.post>[0]
      options?: Parameters<typeof client.v4.exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Exports<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.exports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.exports.post>[0]
          options?: Parameters<typeof client.v4.exports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ExportsExportIdContentsQueryKey(
  params: Parameters<typeof client.v4.exports>[0],
) {
  return ['v4', '/v4/exports/{exportId}/contents', params] as const
}

export function getV4ExportsExportIdContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options: Parameters<ReturnType<typeof client.v4.exports>['contents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ExportsExportIdContentsQueryKey>
  >({
    queryKey: getV4ExportsExportIdContentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .exports(params)
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ExportsExportIdContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ExportsExportIdContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.exports>['contents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV4ExportsExportIdContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ExportsExportIdContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ExportsExportIdContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.exports>['contents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV4ExportsExportIdContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ExportsExportIdStatusQueryKey(
  params: Parameters<typeof client.v4.exports>[0],
) {
  return ['v4', '/v4/exports/{exportId}/status', params] as const
}

export function getV4ExportsExportIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options?: Parameters<ReturnType<typeof client.v4.exports>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ExportsExportIdStatusQueryKey>
  >({
    queryKey: getV4ExportsExportIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .exports(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ExportsExportIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ExportsExportIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.exports>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ExportsExportIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ExportsExportIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ExportsExportIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.exports>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ExportsExportIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey(
  params: Parameters<typeof client.v4.farmOrganizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0],
) {
  return [
    'v4',
    '/v4/farmOrganizations/{farmOrganizationType}/{farmOrganizationId}',
    params,
    params2,
  ] as const
}

export function getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.farmOrganizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey>
  >({
    queryKey: getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .farmOrganizations(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.farmOrganizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.farmOrganizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4FieldsQueryKey(options?: Parameters<typeof client.v4.fields.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/fields', keyArgs] as const
}

export function getV4FieldsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.fields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4FieldsQueryKey>
  >({
    queryKey: getV4FieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Fields<
  TData = Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4FieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4FieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Fields<
  TData = Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4FieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4FieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4FieldsAllQueryKey(options?: Parameters<typeof client.v4.fields.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/fields/all', keyArgs] as const
}

export function getV4FieldsAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.fields.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4FieldsAllQueryKey>
  >({
    queryKey: getV4FieldsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.fields.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4FieldsAll<
  TData = Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4FieldsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.fields.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4FieldsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4FieldsAll<
  TData = Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4FieldsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.fields.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4FieldsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4FieldsFieldIdQueryKey(params: Parameters<typeof client.v4.fields>[0]) {
  return ['v4', '/v4/fields/{fieldId}', params] as const
}

export function getV4FieldsFieldIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.fields>[0],
  options?: Parameters<ReturnType<typeof client.v4.fields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4FieldsFieldIdQueryKey>
  >({
    queryKey: getV4FieldsFieldIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .fields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4FieldsFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4FieldsFieldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4FieldsFieldIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4FieldsFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4FieldsFieldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4FieldsFieldIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4LayersAsAppliedQueryKey(
  options: Parameters<typeof client.v4.layers.asApplied.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/asApplied', keyArgs] as const
}

export function getV4LayersAsAppliedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>['error'], null>,
>(options: Parameters<typeof client.v4.layers.asApplied.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersAsAppliedQueryKey>
  >({
    queryKey: getV4LayersAsAppliedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers.asApplied.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersAsApplied<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsAppliedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asApplied.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4LayersAsAppliedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4LayersAsApplied<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsAppliedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asApplied.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4LayersAsAppliedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4LayersAsAppliedActivityIdContentsQueryKey(
  params: Parameters<typeof client.v4.layers.asApplied>[0],
) {
  return ['v4', '/v4/layers/asApplied/{activityId}/contents', params] as const
}

export function getV4LayersAsAppliedActivityIdContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asApplied>[0],
  options: Parameters<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersAsAppliedActivityIdContentsQueryKey>
  >({
    queryKey: getV4LayersAsAppliedActivityIdContentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers
        .asApplied(params)
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersAsAppliedActivityIdContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asApplied>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsAppliedActivityIdContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV4LayersAsAppliedActivityIdContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4LayersAsAppliedActivityIdContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asApplied>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsAppliedActivityIdContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV4LayersAsAppliedActivityIdContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4LayersAsHarvestedQueryKey(
  options: Parameters<typeof client.v4.layers.asHarvested.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/asHarvested', keyArgs] as const
}

export function getV4LayersAsHarvestedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>['error'], null>,
>(options: Parameters<typeof client.v4.layers.asHarvested.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersAsHarvestedQueryKey>
  >({
    queryKey: getV4LayersAsHarvestedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers.asHarvested.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersAsHarvested<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsHarvestedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asHarvested.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4LayersAsHarvestedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4LayersAsHarvested<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsHarvestedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asHarvested.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4LayersAsHarvestedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4LayersAsHarvestedActivityIdContentsQueryKey(
  params: Parameters<typeof client.v4.layers.asHarvested>[0],
) {
  return ['v4', '/v4/layers/asHarvested/{activityId}/contents', params] as const
}

export function getV4LayersAsHarvestedActivityIdContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asHarvested>[0],
  options: Parameters<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersAsHarvestedActivityIdContentsQueryKey>
  >({
    queryKey: getV4LayersAsHarvestedActivityIdContentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers
        .asHarvested(params)
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersAsHarvestedActivityIdContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asHarvested>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsHarvestedActivityIdContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV4LayersAsHarvestedActivityIdContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4LayersAsHarvestedActivityIdContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asHarvested>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsHarvestedActivityIdContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV4LayersAsHarvestedActivityIdContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4LayersAsPlantedQueryKey(
  options: Parameters<typeof client.v4.layers.asPlanted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/asPlanted', keyArgs] as const
}

export function getV4LayersAsPlantedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>['error'], null>,
>(options: Parameters<typeof client.v4.layers.asPlanted.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersAsPlantedQueryKey>
  >({
    queryKey: getV4LayersAsPlantedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers.asPlanted.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersAsPlanted<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsPlantedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asPlanted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4LayersAsPlantedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4LayersAsPlanted<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsPlantedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asPlanted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4LayersAsPlantedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4LayersAsPlantedActivityIdContentsQueryKey(
  params: Parameters<typeof client.v4.layers.asPlanted>[0],
) {
  return ['v4', '/v4/layers/asPlanted/{activityId}/contents', params] as const
}

export function getV4LayersAsPlantedActivityIdContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asPlanted>[0],
  options: Parameters<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersAsPlantedActivityIdContentsQueryKey>
  >({
    queryKey: getV4LayersAsPlantedActivityIdContentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers
        .asPlanted(params)
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersAsPlantedActivityIdContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asPlanted>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsPlantedActivityIdContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV4LayersAsPlantedActivityIdContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4LayersAsPlantedActivityIdContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.asPlanted>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersAsPlantedActivityIdContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV4LayersAsPlantedActivityIdContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4LayersScoutingObservationsQueryKey(
  options?: Parameters<typeof client.v4.layers.scoutingObservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/scoutingObservations', keyArgs] as const
}

export function getV4LayersScoutingObservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.layers.scoutingObservations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersScoutingObservationsQueryKey>
  >({
    queryKey: getV4LayersScoutingObservationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers.scoutingObservations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersScoutingObservations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersScoutingObservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.layers.scoutingObservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4LayersScoutingObservationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4LayersScoutingObservations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersScoutingObservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.layers.scoutingObservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4LayersScoutingObservationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4LayersScoutingObservationsScoutingObservationIdQueryKey(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
) {
  return ['v4', '/v4/layers/scoutingObservations/{scoutingObservationId}', params] as const
}

export function getV4LayersScoutingObservationsScoutingObservationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersScoutingObservationsScoutingObservationIdQueryKey>
  >({
    queryKey: getV4LayersScoutingObservationsScoutingObservationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers
        .scoutingObservations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersScoutingObservationsScoutingObservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersScoutingObservationsScoutingObservationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4LayersScoutingObservationsScoutingObservationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4LayersScoutingObservationsScoutingObservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersScoutingObservationsScoutingObservationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4LayersScoutingObservationsScoutingObservationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
) {
  return [
    'v4',
    '/v4/layers/scoutingObservations/{scoutingObservationId}/attachments',
    params,
  ] as const
}

export function getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: Parameters<
    ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey>
  >({
    queryKey: getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers
        .scoutingObservations(params)
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersScoutingObservationsScoutingObservationIdAttachments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4LayersScoutingObservationsScoutingObservationIdAttachments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  params2: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0],
) {
  return [
    'v4',
    '/v4/layers/scoutingObservations/{scoutingObservationId}/attachments/{attachmentId}/contents',
    params,
    params2,
  ] as const
}

export function getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
        >['contents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
        >['contents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  params2: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
    >['contents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
          >['contents']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey
    >
  >({
    queryKey:
      getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.layers
        .scoutingObservations(params)
        .attachments(params2)
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
        >['contents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
        >['contents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  params2: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
              >['contents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
      >['contents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
        >['contents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
        >['contents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.layers.scoutingObservations>[0],
  params2: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
              >['contents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
      >['contents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4OperationsAllQueryKey(
  options?: Parameters<typeof client.v4.operations.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/operations/all', keyArgs] as const
}

export function getV4OperationsAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.operations.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.operations.all.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.operations.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.operations.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4OperationsAllQueryKey>
  >({
    queryKey: getV4OperationsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.operations.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4OperationsAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.operations.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.operations.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.operations.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4OperationsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.operations.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4OperationsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4OperationsAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.operations.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.operations.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.operations.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4OperationsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.operations.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4OperationsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4ResourceOwnersResourceOwnerIdQueryKey(
  params: Parameters<typeof client.v4.resourceOwners>[0],
) {
  return ['v4', '/v4/resourceOwners/{resourceOwnerId}', params] as const
}

export function getV4ResourceOwnersResourceOwnerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resourceOwners>[0],
  options?: Parameters<ReturnType<typeof client.v4.resourceOwners>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ResourceOwnersResourceOwnerIdQueryKey>
  >({
    queryKey: getV4ResourceOwnersResourceOwnerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .resourceOwners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ResourceOwnersResourceOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resourceOwners>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ResourceOwnersResourceOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.resourceOwners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ResourceOwnersResourceOwnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ResourceOwnersResourceOwnerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resourceOwners>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ResourceOwnersResourceOwnerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.resourceOwners>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ResourceOwnersResourceOwnerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4UploadsMutationKey() {
  return ['v4', '/v4/uploads', 'POST'] as const
}

export function getPostV4UploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.uploads.post>[0]
      options?: Parameters<typeof client.v4.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Uploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.uploads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.uploads.post>[0]
          options?: Parameters<typeof client.v4.uploads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4UploadsStatusQueryMutationKey() {
  return ['v4', '/v4/uploads/status/query', 'POST'] as const
}

export function getPostV4UploadsStatusQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.uploads.status.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.uploads.status.query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.uploads.status.query.post>[0]
      options?: Parameters<typeof client.v4.uploads.status.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UploadsStatusQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.uploads.status.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UploadsStatusQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.uploads.status.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.uploads.status.query.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.uploads.status.query.post>[0]
          options?: Parameters<typeof client.v4.uploads.status.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UploadsStatusQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV4UploadsUploadIdMutationKey() {
  return ['v4', '/v4/uploads/{uploadId}', 'PUT'] as const
}

export function getPutV4UploadsUploadIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
      options: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UploadsUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.uploads(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UploadsUploadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
          options: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UploadsUploadIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UploadsUploadIdStatusQueryKey(
  params: Parameters<typeof client.v4.uploads>[0],
) {
  return ['v4', '/v4/uploads/{uploadId}/status', params] as const
}

export function getV4UploadsUploadIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: Parameters<ReturnType<typeof client.v4.uploads>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UploadsUploadIdStatusQueryKey>
  >({
    queryKey: getV4UploadsUploadIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .uploads(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4UploadsUploadIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UploadsUploadIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.uploads>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4UploadsUploadIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4UploadsUploadIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UploadsUploadIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.uploads>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4UploadsUploadIdStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
