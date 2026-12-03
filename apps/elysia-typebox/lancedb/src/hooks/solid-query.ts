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

export function getV1TableIndexQueryKey(options?: Parameters<typeof client.v1.table.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/table/', keyArgs] as const
}

export function getV1TableIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.table.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.table.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.table.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.table.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TableIndexQueryKey>
  >({
    queryKey: getV1TableIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.table.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1TableIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v1.table.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.table.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.table.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1TableIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.table.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1TableIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1TableNameCreateIndexMutationKey() {
  return ['v1', '/v1/table/{name}/create/', 'POST'] as const
}

export function getPostV1TableNameCreateIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameCreateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameCreateIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['create']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameCreateIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1TableNameQueryIndexMutationKey() {
  return ['v1', '/v1/table/{name}/query/', 'POST'] as const
}

export function getPostV1TableNameQueryIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameQueryIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameQueryIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['query']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameQueryIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1TableNameInsertIndexMutationKey() {
  return ['v1', '/v1/table/{name}/insert/', 'POST'] as const
}

export function getPostV1TableNameInsertIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['insert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameInsertIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameInsertIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['insert']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['insert']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameInsertIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1TableNameMergeInsertIndexMutationKey() {
  return ['v1', '/v1/table/{name}/merge_insert/', 'POST'] as const
}

export function getPostV1TableNameMergeInsertIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['merge_insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['merge_insert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[0]
      options: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameMergeInsertIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).merge_insert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameMergeInsertIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['merge_insert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['merge_insert']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.table>['merge_insert']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameMergeInsertIndexMutationOptions<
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

export function getPostV1TableNameDeleteIndexMutationKey() {
  return ['v1', '/v1/table/{name}/delete/', 'POST'] as const
}

export function getPostV1TableNameDeleteIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameDeleteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameDeleteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['delete']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameDeleteIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1TableNameDropIndexMutationKey() {
  return ['v1', '/v1/table/{name}/drop/', 'POST'] as const
}

export function getPostV1TableNameDropIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['drop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['drop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameDropIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).drop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameDropIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['drop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['drop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['drop']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameDropIndexMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1TableNameDescribeIndexMutationKey() {
  return ['v1', '/v1/table/{name}/describe/', 'POST'] as const
}

export function getPostV1TableNameDescribeIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['describe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['describe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameDescribeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).describe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameDescribeIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['describe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['describe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['describe']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameDescribeIndexMutationOptions<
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

export function getPostV1TableNameIndexListIndexMutationKey() {
  return ['v1', '/v1/table/{name}/index/list/', 'POST'] as const
}

export function getPostV1TableNameIndexListIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['index']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['index']['list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameIndexListIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).index.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameIndexListIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['index']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['index']['list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['index']['list']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameIndexListIndexMutationOptions<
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

export function getPostV1TableNameCreateIndexIndexMutationKey() {
  return ['v1', '/v1/table/{name}/create_index/', 'POST'] as const
}

export function getPostV1TableNameCreateIndexIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_index']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameCreateIndexIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).create_index.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameCreateIndexIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_index']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.table>['create_index']['post']>[1]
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
    const mutationDefaults = getPostV1TableNameCreateIndexIndexMutationOptions<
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

export function getPostV1TableNameCreateScalarIndexIndexMutationKey() {
  return ['v1', '/v1/table/{name}/create_scalar_index/', 'POST'] as const
}

export function getPostV1TableNameCreateScalarIndexIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.table>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameCreateScalarIndexIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).create_scalar_index.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameCreateScalarIndexIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.table>['create_scalar_index']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.table>['create_scalar_index']['post']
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
    const mutationDefaults = getPostV1TableNameCreateScalarIndexIndexMutationOptions<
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

export function getPostV1TableNameIndexIndexNameDropIndexMutationKey() {
  return ['v1', '/v1/table/{name}/index/{index_name}/drop/', 'POST'] as const
}

export function getPostV1TableNameIndexIndexNameDropIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.table>[0],
  params2: Parameters<ReturnType<typeof client.v1.table>['index']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TableNameIndexIndexNameDropIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.table(params).index(params2).drop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1TableNameIndexIndexNameDropIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.table>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.table>['index']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.table>['index']>['drop']['post']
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
    const mutationDefaults = getPostV1TableNameIndexIndexNameDropIndexMutationOptions<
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
