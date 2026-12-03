import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCatalogsKey() {
  return ['catalogs'] as const
}

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getDeltaKey() {
  return ['delta'] as const
}

export function getExternalLocationsKey() {
  return ['external-locations'] as const
}

export function getFunctionsKey() {
  return ['functions'] as const
}

export function getMetastoreSummaryKey() {
  return ['metastore_summary'] as const
}

export function getModelsKey() {
  return ['models'] as const
}

export function getPermissionsKey() {
  return ['permissions'] as const
}

export function getSchemasKey() {
  return ['schemas'] as const
}

export function getStagingTablesKey() {
  return ['staging-tables'] as const
}

export function getTablesKey() {
  return ['tables'] as const
}

export function getTemporaryModelVersionCredentialsKey() {
  return ['temporary-model-version-credentials'] as const
}

export function getTemporaryPathCredentialsKey() {
  return ['temporary-path-credentials'] as const
}

export function getTemporaryTableCredentialsKey() {
  return ['temporary-table-credentials'] as const
}

export function getTemporaryVolumeCredentialsKey() {
  return ['temporary-volume-credentials'] as const
}

export function getVolumesKey() {
  return ['volumes'] as const
}

export function getCatalogsQueryKey(options?: Parameters<typeof client.catalogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs', keyArgs] as const
}

export function getCatalogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(options?: Parameters<typeof client.catalogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsQueryKey>
  >({
    queryKey: getCatalogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCatalogs<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCatalogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCatalogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCatalogsMutationKey() {
  return ['catalogs', '/catalogs', 'POST'] as const
}

export function getPostCatalogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.post>[0]
      options?: Parameters<typeof client.catalogs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.catalogs.post>[0]
            options?: Parameters<typeof client.catalogs.post>[1]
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
    const mutationDefaults = getPostCatalogsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCatalogsNameQueryKey(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogs', '/catalogs/{name}', params, keyArgs] as const
}

export function getCatalogsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsNameQueryKey>
  >({
    queryKey: getCatalogsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCatalogsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.catalogs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCatalogsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCatalogsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteCatalogsNameMutationKey() {
  return ['catalogs', '/catalogs/{name}', 'DELETE'] as const
}

export function getDeleteCatalogsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.catalogs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCatalogsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.catalogs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.catalogs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs>['delete']>[1]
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
    const mutationDefaults = getDeleteCatalogsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchCatalogsNameMutationKey() {
  return ['catalogs', '/catalogs/{name}', 'PATCH'] as const
}

export function getPatchCatalogsNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCatalogsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCatalogsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.catalogs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogs>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.catalogs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.catalogs>['patch']>[1]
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
    const mutationDefaults = getPatchCatalogsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSchemasQueryKey(options: Parameters<typeof client.schemas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schemas', '/schemas', keyArgs] as const
}

export function getSchemasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.get>>['error'], null>,
>(options: Parameters<typeof client.schemas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemasQueryKey>
  >({
    queryKey: getSchemasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schemas.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchemas<
  TData = Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schemas.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSchemasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schemas.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSchemasQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSchemasMutationKey() {
  return ['schemas', '/schemas', 'POST'] as const
}

export function getPostSchemasMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schemas.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.schemas.post>[0]
      options?: Parameters<typeof client.schemas.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schemas.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSchemas<
  TError = Exclude<Awaited<ReturnType<typeof client.schemas.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.schemas.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.schemas.post>[0]
            options?: Parameters<typeof client.schemas.post>[1]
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
    const mutationDefaults = getPostSchemasMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSchemasFullNameQueryKey(
  params: Parameters<typeof client.schemas>[0],
  options?: Parameters<ReturnType<typeof client.schemas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schemas', '/schemas/{full_name}', params, keyArgs] as const
}

export function getSchemasFullNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schemas>[0],
  options?: Parameters<ReturnType<typeof client.schemas>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchemasFullNameQueryKey>
  >({
    queryKey: getSchemasFullNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schemas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSchemasFullName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.schemas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSchemasFullNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schemas>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchemasFullNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSchemasFullNameMutationKey() {
  return ['schemas', '/schemas/{full_name}', 'DELETE'] as const
}

export function getDeleteSchemasFullNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schemas>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schemas>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.schemas>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.schemas>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSchemasFullNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schemas(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSchemasFullName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.schemas>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.schemas>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.schemas>['delete']>[1]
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
    const mutationDefaults = getDeleteSchemasFullNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchSchemasFullNameMutationKey() {
  return ['schemas', '/schemas/{full_name}', 'PATCH'] as const
}

export function getPatchSchemasFullNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schemas>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schemas>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.schemas>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.schemas>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSchemasFullNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schemas(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSchemasFullName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schemas>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.schemas>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schemas>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.schemas>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.schemas>['patch']>[1]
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
    const mutationDefaults = getPatchSchemasFullNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStagingTablesMutationKey() {
  return ['staging-tables', '/staging-tables', 'POST'] as const
}

export function getPostStagingTablesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['staging-tables']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['staging-tables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['staging-tables']['post']>[0]
      options?: Parameters<(typeof client)['staging-tables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStagingTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['staging-tables'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStagingTables<
  TError = Exclude<Awaited<ReturnType<(typeof client)['staging-tables']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['staging-tables']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['staging-tables']['post']>[0]
            options?: Parameters<(typeof client)['staging-tables']['post']>[1]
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
    const mutationDefaults = getPostStagingTablesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTablesQueryKey(options: Parameters<typeof client.tables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables', keyArgs] as const
}

export function getTablesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tables.get>>['error'], null>,
>(options: Parameters<typeof client.tables.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tables.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTablesQueryKey>
  >({
    queryKey: getTablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tables.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTables<
  TData = Extract<Awaited<ReturnType<typeof client.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tables.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tables.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTablesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tables.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTablesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTablesMutationKey() {
  return ['tables', '/tables', 'POST'] as const
}

export function getPostTablesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tables.post>[0]
      options?: Parameters<typeof client.tables.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTables<
  TError = Exclude<Awaited<ReturnType<typeof client.tables.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tables.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tables.post>[0]
            options?: Parameters<typeof client.tables.post>[1]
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
    const mutationDefaults = getPostTablesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTablesFullNameQueryKey(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tables', '/tables/{full_name}', params, keyArgs] as const
}

export function getTablesFullNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tables>[0],
  options?: Parameters<ReturnType<typeof client.tables>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTablesFullNameQueryKey>
  >({
    queryKey: getTablesFullNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tables(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTablesFullName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tables>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTablesFullNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tables>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTablesFullNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteTablesFullNameMutationKey() {
  return ['tables', '/tables/{full_name}', 'DELETE'] as const
}

export function getDeleteTablesFullNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTablesFullNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTablesFullName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tables>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tables>['delete']>[1]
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
    const mutationDefaults = getDeleteTablesFullNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchTablesFullNameMutationKey() {
  return ['tables', '/tables/{full_name}', 'PATCH'] as const
}

export function getPatchTablesFullNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tables>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tables>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tables>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTablesFullNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tables(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTablesFullName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tables>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tables>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tables>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tables>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tables>['patch']>[1]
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
    const mutationDefaults = getPatchTablesFullNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVolumesQueryKey(options: Parameters<typeof client.volumes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volumes', '/volumes', keyArgs] as const
}

export function getVolumesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(options: Parameters<typeof client.volumes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesQueryKey>
  >({
    queryKey: getVolumesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.volumes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVolumes<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVolumesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.volumes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVolumesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVolumesMutationKey() {
  return ['volumes', '/volumes', 'POST'] as const
}

export function getPostVolumesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.volumes.post>[0]
      options?: Parameters<typeof client.volumes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.volumes.post>[0]
            options?: Parameters<typeof client.volumes.post>[1]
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
    const mutationDefaults = getPostVolumesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVolumesNameQueryKey(
  params: Parameters<typeof client.volumes>[0],
  options?: Parameters<ReturnType<typeof client.volumes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volumes', '/volumes/{name}', params, keyArgs] as const
}

export function getVolumesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: Parameters<ReturnType<typeof client.volumes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesNameQueryKey>
  >({
    queryKey: getVolumesNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .volumes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVolumesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.volumes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVolumesNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.volumes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVolumesNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteVolumesNameMutationKey() {
  return ['volumes', '/volumes/{name}', 'DELETE'] as const
}

export function getDeleteVolumesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.volumes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVolumesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVolumesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.volumes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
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
    const mutationDefaults = getDeleteVolumesNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchVolumesNameMutationKey() {
  return ['volumes', '/volumes/{name}', 'PATCH'] as const
}

export function getPatchVolumesNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.volumes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.volumes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.volumes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.volumes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVolumesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchVolumesName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.volumes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.volumes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.volumes>['patch']>[1]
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
    const mutationDefaults = getPatchVolumesNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemporaryModelVersionCredentialsMutationKey() {
  return [
    'temporary-model-version-credentials',
    '/temporary-model-version-credentials',
    'POST',
  ] as const
}

export function getPostTemporaryModelVersionCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['temporary-model-version-credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['temporary-model-version-credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['temporary-model-version-credentials']['post']>[0]
      options?: Parameters<(typeof client)['temporary-model-version-credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemporaryModelVersionCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['temporary-model-version-credentials'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostTemporaryModelVersionCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['temporary-model-version-credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['temporary-model-version-credentials']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['temporary-model-version-credentials']['post']>[0]
            options?: Parameters<(typeof client)['temporary-model-version-credentials']['post']>[1]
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
    const mutationDefaults = getPostTemporaryModelVersionCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemporaryTableCredentialsMutationKey() {
  return ['temporary-table-credentials', '/temporary-table-credentials', 'POST'] as const
}

export function getPostTemporaryTableCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['temporary-table-credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['temporary-table-credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['temporary-table-credentials']['post']>[0]
      options?: Parameters<(typeof client)['temporary-table-credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemporaryTableCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['temporary-table-credentials'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemporaryTableCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['temporary-table-credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['temporary-table-credentials']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['temporary-table-credentials']['post']>[0]
            options?: Parameters<(typeof client)['temporary-table-credentials']['post']>[1]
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
    const mutationDefaults = getPostTemporaryTableCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemporaryVolumeCredentialsMutationKey() {
  return ['temporary-volume-credentials', '/temporary-volume-credentials', 'POST'] as const
}

export function getPostTemporaryVolumeCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['temporary-volume-credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['temporary-volume-credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['temporary-volume-credentials']['post']>[0]
      options?: Parameters<(typeof client)['temporary-volume-credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemporaryVolumeCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['temporary-volume-credentials'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemporaryVolumeCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['temporary-volume-credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['temporary-volume-credentials']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['temporary-volume-credentials']['post']>[0]
            options?: Parameters<(typeof client)['temporary-volume-credentials']['post']>[1]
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
    const mutationDefaults = getPostTemporaryVolumeCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFunctionsQueryKey(options: Parameters<typeof client.functions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions', keyArgs] as const
}

export function getFunctionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.get>>['error'], null>,
>(options: Parameters<typeof client.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsQueryKey>
  >({
    queryKey: getFunctionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.functions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFunctions<
  TData = Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFunctionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.functions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFunctionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFunctionsMutationKey() {
  return ['functions', '/functions', 'POST'] as const
}

export function getPostFunctionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.functions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.functions.post>[0]
      options?: Parameters<typeof client.functions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.functions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.functions.post>[0]
            options?: Parameters<typeof client.functions.post>[1]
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
    const mutationDefaults = getPostFunctionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFunctionsNameQueryKey(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions/{name}', params, keyArgs] as const
}

export function getFunctionsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsNameQueryKey>
  >({
    queryKey: getFunctionsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFunctionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.functions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFunctionsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFunctionsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteFunctionsNameMutationKey() {
  return ['functions', '/functions/{name}', 'DELETE'] as const
}

export function getDeleteFunctionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.functions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFunctionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFunctionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.functions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.functions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.functions>['delete']>[1]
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
    const mutationDefaults = getDeleteFunctionsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchFunctionsNameMutationKey() {
  return ['functions', '/functions/{name}', 'PATCH'] as const
}

export function getPatchFunctionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFunctionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFunctionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.functions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.functions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.functions>['patch']>[1]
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
    const mutationDefaults = getPatchFunctionsNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getModelsQueryKey(options?: Parameters<typeof client.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['models', '/models', keyArgs] as const
}

export function getModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: Parameters<typeof client.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelsQueryKey>
  >({
    queryKey: getModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getModelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostModelsMutationKey() {
  return ['models', '/models', 'POST'] as const
}

export function getPostModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.models.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.models.post>[0]
      options?: Parameters<typeof client.models.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.models.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.models.post>[0]
            options?: Parameters<typeof client.models.post>[1]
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
    const mutationDefaults = getPostModelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getModelsFullNameQueryKey(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['models', '/models/{full_name}', params, keyArgs] as const
}

export function getModelsFullNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelsFullNameQueryKey>
  >({
    queryKey: getModelsFullNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModelsFullName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.models>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModelsFullNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getModelsFullNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteModelsFullNameMutationKey() {
  return ['models', '/models/{full_name}', 'DELETE'] as const
}

export function getDeleteModelsFullNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModelsFullNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteModelsFullName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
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
    const mutationDefaults = getDeleteModelsFullNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchModelsFullNameMutationKey() {
  return ['models', '/models/{full_name}', 'PATCH'] as const
}

export function getPatchModelsFullNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.models>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.models>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchModelsFullNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchModelsFullName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.models>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.models>['patch']>[1]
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
    const mutationDefaults = getPatchModelsFullNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostModelsVersionsMutationKey() {
  return ['models', '/models/versions', 'POST'] as const
}

export function getPostModelsVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.models.versions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.models.versions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.models.versions.post>[0]
      options?: Parameters<typeof client.models.versions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModelsVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models.versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModelsVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.models.versions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.models.versions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.models.versions.post>[0]
            options?: Parameters<typeof client.models.versions.post>[1]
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
    const mutationDefaults = getPostModelsVersionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getModelsFullNameVersionsQueryKey(params: Parameters<typeof client.models>[0]) {
  return ['models', '/models/{full_name}/versions', params] as const
}

export function getModelsFullNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsFullNameVersionsQueryKey>
  >({
    queryKey: getModelsFullNameVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModelsFullNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.models>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.models>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.models>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModelsFullNameVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.models>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getModelsFullNameVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getModelsFullNameVersionsVersionQueryKey(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['versions']>[0],
) {
  return ['models', '/models/{full_name}/versions/{version}', params, params2] as const
}

export function getModelsFullNameVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.models>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsFullNameVersionsVersionQueryKey>
  >({
    queryKey: getModelsFullNameVersionsVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModelsFullNameVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModelsFullNameVersionsVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.models>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getModelsFullNameVersionsVersionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteModelsFullNameVersionsVersionMutationKey() {
  return ['models', '/models/{full_name}/versions/{version}', 'DELETE'] as const
}

export function getDeleteModelsFullNameVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.models>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.models>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModelsFullNameVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteModelsFullNameVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.models>['versions']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.models>['versions']>['delete']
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
    const mutationDefaults = getDeleteModelsFullNameVersionsVersionMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchModelsFullNameVersionsVersionMutationKey() {
  return ['models', '/models/{full_name}/versions/{version}', 'PATCH'] as const
}

export function getPatchModelsFullNameVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.models>['versions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.models>['versions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchModelsFullNameVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params).versions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchModelsFullNameVersionsVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.models>['versions']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.models>['versions']>['patch']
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
    const mutationDefaults = getPatchModelsFullNameVersionsVersionMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchModelsFullNameVersionsVersionFinalizeMutationKey() {
  return ['models', '/models/{full_name}/versions/{version}/finalize', 'PATCH'] as const
}

export function getPatchModelsFullNameVersionsVersionFinalizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['finalize']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['finalize']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.models>['versions']>['finalize']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.models>['versions']>['finalize']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchModelsFullNameVersionsVersionFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .models(params)
        .versions(params2)
        .finalize.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchModelsFullNameVersionsVersionFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['versions']>['finalize']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.models>['versions']>['finalize']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.models>['versions']>['finalize']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.models>['versions']>['finalize']['patch']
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
    const mutationDefaults = getPatchModelsFullNameVersionsVersionFinalizeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemporaryPathCredentialsMutationKey() {
  return ['temporary-path-credentials', '/temporary-path-credentials', 'POST'] as const
}

export function getPostTemporaryPathCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['temporary-path-credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['temporary-path-credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['temporary-path-credentials']['post']>[0]
      options?: Parameters<(typeof client)['temporary-path-credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemporaryPathCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['temporary-path-credentials'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemporaryPathCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['temporary-path-credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['temporary-path-credentials']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['temporary-path-credentials']['post']>[0]
            options?: Parameters<(typeof client)['temporary-path-credentials']['post']>[1]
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
    const mutationDefaults = getPostTemporaryPathCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPermissionsSecurableTypeFullNameQueryKey(
  params: Parameters<typeof client.permissions>[0],
  params2: Parameters<ReturnType<typeof client.permissions>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.permissions>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'permissions',
    '/permissions/{securable_type}/{full_name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getPermissionsSecurableTypeFullNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.permissions>[0],
  params2: Parameters<ReturnType<typeof client.permissions>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.permissions>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionsSecurableTypeFullNameQueryKey>
  >({
    queryKey: getPermissionsSecurableTypeFullNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .permissions(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPermissionsSecurableTypeFullName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.permissions>[0],
  params2: () => Parameters<ReturnType<typeof client.permissions>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPermissionsSecurableTypeFullNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.permissions>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPermissionsSecurableTypeFullNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPatchPermissionsSecurableTypeFullNameMutationKey() {
  return ['permissions', '/permissions/{securable_type}/{full_name}', 'PATCH'] as const
}

export function getPatchPermissionsSecurableTypeFullNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.permissions>[0],
  params2: Parameters<ReturnType<typeof client.permissions>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.permissions>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.permissions>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPermissionsSecurableTypeFullNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPermissionsSecurableTypeFullName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.permissions>[0],
  params2: () => Parameters<ReturnType<typeof client.permissions>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.permissions>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.permissions>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.permissions>>['patch']>[1]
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
    const mutationDefaults = getPatchPermissionsSecurableTypeFullNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMetastoreSummaryQueryKey() {
  return ['metastore_summary', '/metastore_summary'] as const
}

export function getMetastoreSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.metastore_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metastore_summary.get>>['error'], null>,
>(options?: Parameters<typeof client.metastore_summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metastore_summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetastoreSummaryQueryKey>
  >({
    queryKey: getMetastoreSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metastore_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetastoreSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.metastore_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metastore_summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.metastore_summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetastoreSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metastore_summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetastoreSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCredentialsQueryKey(options?: Parameters<typeof client.credentials.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credentials', '/credentials', keyArgs] as const
}

export function getCredentialsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.credentials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.get>>['error'], null>,
>(options?: Parameters<typeof client.credentials.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.credentials.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCredentialsQueryKey>
  >({
    queryKey: getCredentialsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCredentials<
  TData = Extract<Awaited<ReturnType<typeof client.credentials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.credentials.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.credentials.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCredentialsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCredentialsMutationKey() {
  return ['credentials', '/credentials', 'POST'] as const
}

export function getPostCredentialsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.credentials.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.credentials.post>[0]
      options?: Parameters<typeof client.credentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCredentials<
  TError = Exclude<Awaited<ReturnType<typeof client.credentials.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.credentials.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.credentials.post>[0]
            options?: Parameters<typeof client.credentials.post>[1]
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
    const mutationDefaults = getPostCredentialsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCredentialsNameQueryKey(params: Parameters<typeof client.credentials>[0]) {
  return ['credentials', '/credentials/{name}', params] as const
}

export function getCredentialsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credentials>[0],
  options?: Parameters<ReturnType<typeof client.credentials>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCredentialsNameQueryKey>
  >({
    queryKey: getCredentialsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .credentials(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCredentialsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.credentials>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credentials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCredentialsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.credentials>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCredentialsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteCredentialsNameMutationKey() {
  return ['credentials', '/credentials/{name}', 'DELETE'] as const
}

export function getDeleteCredentialsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credentials>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credentials>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.credentials>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.credentials>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCredentialsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credentials(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCredentialsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.credentials>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credentials>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.credentials>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.credentials>['delete']>[1]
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
    const mutationDefaults = getDeleteCredentialsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchCredentialsNameMutationKey() {
  return ['credentials', '/credentials/{name}', 'PATCH'] as const
}

export function getPatchCredentialsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.credentials>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.credentials>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.credentials>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.credentials>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCredentialsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.credentials(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCredentialsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credentials>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.credentials>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.credentials>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.credentials>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.credentials>['patch']>[1]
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
    const mutationDefaults = getPatchCredentialsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getExternalLocationsQueryKey(
  options?: Parameters<(typeof client)['external-locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['external-locations', '/external-locations', keyArgs] as const
}

export function getExternalLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['external-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['external-locations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['external-locations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['external-locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExternalLocationsQueryKey>
  >({
    queryKey: getExternalLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['external-locations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExternalLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['external-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['external-locations']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['external-locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExternalLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['external-locations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExternalLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostExternalLocationsMutationKey() {
  return ['external-locations', '/external-locations', 'POST'] as const
}

export function getPostExternalLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['external-locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['external-locations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['external-locations']['post']>[0]
      options?: Parameters<(typeof client)['external-locations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExternalLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['external-locations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExternalLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['external-locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['external-locations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['external-locations']['post']>[0]
            options?: Parameters<(typeof client)['external-locations']['post']>[1]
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
    const mutationDefaults = getPostExternalLocationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getExternalLocationsNameQueryKey(
  params: Parameters<(typeof client)['external-locations']>[0],
  options?: Parameters<ReturnType<(typeof client)['external-locations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['external-locations', '/external-locations/{name}', params, keyArgs] as const
}

export function getExternalLocationsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['external-locations']>[0],
  options?: Parameters<ReturnType<(typeof client)['external-locations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExternalLocationsNameQueryKey>
  >({
    queryKey: getExternalLocationsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['external-locations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExternalLocationsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['external-locations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExternalLocationsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['external-locations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getExternalLocationsNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteExternalLocationsNameMutationKey() {
  return ['external-locations', '/external-locations/{name}', 'DELETE'] as const
}

export function getDeleteExternalLocationsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['external-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['external-locations']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['external-locations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExternalLocationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['external-locations'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteExternalLocationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['external-locations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['external-locations']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['external-locations']>['delete']>[1]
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
    const mutationDefaults = getDeleteExternalLocationsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchExternalLocationsNameMutationKey() {
  return ['external-locations', '/external-locations/{name}', 'PATCH'] as const
}

export function getPatchExternalLocationsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['external-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['external-locations']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['external-locations']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExternalLocationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['external-locations'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchExternalLocationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['external-locations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['external-locations']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['external-locations']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['external-locations']>['patch']>[1]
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
    const mutationDefaults = getPatchExternalLocationsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeltaPreviewCommitsQueryKey() {
  return ['delta', '/delta/preview/commits'] as const
}

export function getDeltaPreviewCommitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.delta.preview.commits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delta.preview.commits.get>>['error'], null>,
>(options?: Parameters<typeof client.delta.preview.commits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.delta.preview.commits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeltaPreviewCommitsQueryKey>
  >({
    queryKey: getDeltaPreviewCommitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.delta.preview.commits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeltaPreviewCommits<
  TData = Extract<
    Awaited<ReturnType<typeof client.delta.preview.commits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delta.preview.commits.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.delta.preview.commits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeltaPreviewCommitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.delta.preview.commits.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeltaPreviewCommitsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDeltaPreviewCommitsMutationKey() {
  return ['delta', '/delta/preview/commits', 'POST'] as const
}

export function getPostDeltaPreviewCommitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.delta.preview.commits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.delta.preview.commits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.delta.preview.commits.post>[0]
      options?: Parameters<typeof client.delta.preview.commits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeltaPreviewCommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delta.preview.commits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeltaPreviewCommits<
  TError = Exclude<Awaited<ReturnType<typeof client.delta.preview.commits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.delta.preview.commits.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.delta.preview.commits.post>[0]
            options?: Parameters<typeof client.delta.preview.commits.post>[1]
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
    const mutationDefaults = getPostDeltaPreviewCommitsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
