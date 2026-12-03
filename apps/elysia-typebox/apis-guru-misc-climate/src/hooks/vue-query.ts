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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v4.boundaries.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v4.boundaries.post>[0]
            options?: Parameters<typeof client.v4.boundaries.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.boundaries>[0]>,
) {
  return ['v4', '/v4/boundaries/{boundaryId}', toValue(params)] as const
}

export function getV4BoundariesBoundaryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.boundaries>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.boundaries>['get']>[0],
) {
  return {
    queryKey: computed(() => getV4BoundariesBoundaryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .boundaries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.boundaries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.boundaries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4BoundariesBoundaryIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV4BoundariesBoundaryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .boundaries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v4.exports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v4.exports.post>[0]
            options?: Parameters<typeof client.v4.exports.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.exports>[0]>,
) {
  return ['v4', '/v4/exports/{exportId}/contents', toValue(params)] as const
}

export function getV4ExportsExportIdContentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.exports>[0]>,
  options: Parameters<ReturnType<typeof client.v4.exports>['contents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV4ExportsExportIdContentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .exports(toValue(params))
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.exports>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.exports>['contents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4ExportsExportIdContentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV4ExportsExportIdContentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .exports(toValue(params))
          .contents.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4ExportsExportIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.exports>[0]>,
) {
  return ['v4', '/v4/exports/{exportId}/status', toValue(params)] as const
}

export function getV4ExportsExportIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.exports>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.exports>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getV4ExportsExportIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .exports(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.exports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.exports>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4ExportsExportIdStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV4ExportsExportIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .exports(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.farmOrganizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0]>,
) {
  return [
    'v4',
    '/v4/farmOrganizations/{farmOrganizationType}/{farmOrganizationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.farmOrganizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .farmOrganizations(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.farmOrganizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v4.farmOrganizations>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.farmOrganizations>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .farmOrganizations(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4FieldsQueryKey(options?: Parameters<typeof client.v4.fields.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/fields', keyArgs] as const
}

export function getV4FieldsQueryOptions(options?: Parameters<typeof client.v4.fields.get>[0]) {
  return {
    queryKey: getV4FieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV4Fields<
  TData = Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v4.fields.get>>, { error: null }>['data'],
          ReturnType<typeof getV4FieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4FieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.fields.get({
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

export function getV4FieldsAllQueryKey(options?: Parameters<typeof client.v4.fields.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/fields/all', keyArgs] as const
}

export function getV4FieldsAllQueryOptions(
  options?: Parameters<typeof client.v4.fields.all.get>[0],
) {
  return {
    queryKey: getV4FieldsAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.fields.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV4FieldsAll<
  TData = Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.fields.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v4.fields.all.get>>, { error: null }>['data'],
          ReturnType<typeof getV4FieldsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.fields.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4FieldsAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.fields.all.get({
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

export function getV4FieldsFieldIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.fields>[0]>,
) {
  return ['v4', '/v4/fields/{fieldId}', toValue(params)] as const
}

export function getV4FieldsFieldIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.fields>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.fields>['get']>[0],
) {
  return {
    queryKey: computed(() => getV4FieldsFieldIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .fields(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4FieldsFieldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.fields>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.fields>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4FieldsFieldIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV4FieldsFieldIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .fields(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4LayersAsAppliedQueryKey(
  options: Parameters<typeof client.v4.layers.asApplied.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/layers/asApplied', keyArgs] as const
}

export function getV4LayersAsAppliedQueryOptions(
  options: Parameters<typeof client.v4.layers.asApplied.get>[0],
) {
  return {
    queryKey: getV4LayersAsAppliedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers.asApplied.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v4.layers.asApplied.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersAsAppliedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asApplied.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4LayersAsAppliedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers.asApplied.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4LayersAsAppliedActivityIdContentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asApplied>[0]>,
) {
  return ['v4', '/v4/layers/asApplied/{activityId}/contents', toValue(params)] as const
}

export function getV4LayersAsAppliedActivityIdContentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asApplied>[0]>,
  options: Parameters<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV4LayersAsAppliedActivityIdContentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers
        .asApplied(toValue(params))
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asApplied>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.layers.asApplied>['contents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersAsAppliedActivityIdContentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV4LayersAsAppliedActivityIdContentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers
          .asApplied(toValue(params))
          .contents.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV4LayersAsHarvestedQueryOptions(
  options: Parameters<typeof client.v4.layers.asHarvested.get>[0],
) {
  return {
    queryKey: getV4LayersAsHarvestedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers.asHarvested.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v4.layers.asHarvested.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersAsHarvestedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asHarvested.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4LayersAsHarvestedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers.asHarvested.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4LayersAsHarvestedActivityIdContentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asHarvested>[0]>,
) {
  return ['v4', '/v4/layers/asHarvested/{activityId}/contents', toValue(params)] as const
}

export function getV4LayersAsHarvestedActivityIdContentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asHarvested>[0]>,
  options: Parameters<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV4LayersAsHarvestedActivityIdContentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers
        .asHarvested(toValue(params))
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asHarvested>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.layers.asHarvested>['contents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersAsHarvestedActivityIdContentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV4LayersAsHarvestedActivityIdContentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers
          .asHarvested(toValue(params))
          .contents.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV4LayersAsPlantedQueryOptions(
  options: Parameters<typeof client.v4.layers.asPlanted.get>[0],
) {
  return {
    queryKey: getV4LayersAsPlantedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers.asPlanted.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v4.layers.asPlanted.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersAsPlantedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.layers.asPlanted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4LayersAsPlantedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers.asPlanted.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4LayersAsPlantedActivityIdContentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asPlanted>[0]>,
) {
  return ['v4', '/v4/layers/asPlanted/{activityId}/contents', toValue(params)] as const
}

export function getV4LayersAsPlantedActivityIdContentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asPlanted>[0]>,
  options: Parameters<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV4LayersAsPlantedActivityIdContentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers
        .asPlanted(toValue(params))
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.asPlanted>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.layers.asPlanted>['contents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersAsPlantedActivityIdContentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV4LayersAsPlantedActivityIdContentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers
          .asPlanted(toValue(params))
          .contents.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV4LayersScoutingObservationsQueryOptions(
  options?: Parameters<typeof client.v4.layers.scoutingObservations.get>[0],
) {
  return {
    queryKey: getV4LayersScoutingObservationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers.scoutingObservations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v4.layers.scoutingObservations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersScoutingObservationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV4LayersScoutingObservationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers.scoutingObservations.get({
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

export function getV4LayersScoutingObservationsScoutingObservationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
) {
  return ['v4', '/v4/layers/scoutingObservations/{scoutingObservationId}', toValue(params)] as const
}

export function getV4LayersScoutingObservationsScoutingObservationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV4LayersScoutingObservationsScoutingObservationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers
        .scoutingObservations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.layers.scoutingObservations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersScoutingObservationsScoutingObservationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV4LayersScoutingObservationsScoutingObservationIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
) {
  return [
    'v4',
    '/v4/layers/scoutingObservations/{scoutingObservationId}/attachments',
    toValue(params),
  ] as const
}

export function getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers
        .scoutingObservations(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV4LayersScoutingObservationsScoutingObservationIdAttachmentsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0]
  >,
) {
  return [
    'v4',
    '/v4/layers/scoutingObservations/{scoutingObservationId}/attachments/{attachmentId}/contents',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']
    >['contents']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.layers
        .scoutingObservations(toValue(params))
        .attachments(toValue(params2))
        .contents.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.layers.scoutingObservations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.layers.scoutingObservations>['attachments']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.layers
          .scoutingObservations(toValue(params))
          .attachments(toValue(params2))
          .contents.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV4OperationsAllQueryOptions(
  options?: Parameters<typeof client.v4.operations.all.get>[0],
) {
  return {
    queryKey: getV4OperationsAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.operations.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v4.operations.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v4.operations.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4OperationsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.operations.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4OperationsAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.operations.all.get({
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

export function getV4ResourceOwnersResourceOwnerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.resourceOwners>[0]>,
) {
  return ['v4', '/v4/resourceOwners/{resourceOwnerId}', toValue(params)] as const
}

export function getV4ResourceOwnersResourceOwnerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.resourceOwners>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.resourceOwners>['get']>[0],
) {
  return {
    queryKey: computed(() => getV4ResourceOwnersResourceOwnerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .resourceOwners(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.resourceOwners>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.resourceOwners>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4ResourceOwnersResourceOwnerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV4ResourceOwnersResourceOwnerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .resourceOwners(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v4.uploads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v4.uploads.post>[0]
            options?: Parameters<typeof client.v4.uploads.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v4.uploads>[0]>) {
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
      const { data, error } = await client.v4.uploads(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UploadsUploadId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.uploads>[0]>,
) {
  return ['v4', '/v4/uploads/{uploadId}/status', toValue(params)] as const
}

export function getV4UploadsUploadIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.uploads>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.uploads>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getV4UploadsUploadIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .uploads(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v4.uploads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4UploadsUploadIdStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV4UploadsUploadIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .uploads(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
