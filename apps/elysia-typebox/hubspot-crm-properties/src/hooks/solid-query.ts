import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmProperties202609ObjectTypeQueryKey(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/properties/2026-09/{objectType}', params, keyArgs] as const
}

export function getCrmProperties202609ObjectTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmProperties202609ObjectTypeQueryKey>
  >({
    queryKey: getCrmProperties202609ObjectTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.properties['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrmProperties202609ObjectType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmProperties202609ObjectTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmProperties202609ObjectTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCrmProperties202609ObjectTypeMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}', 'POST'] as const
}

export function getPostCrmProperties202609ObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.properties)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmProperties202609ObjectTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmProperties202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>[1]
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
    const mutationDefaults = getPostCrmProperties202609ObjectTypeMutationOptions<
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

export function getPostCrmProperties202609ObjectTypeBatchArchiveMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/batch/archive', 'POST'] as const
}

export function getPostCrmProperties202609ObjectTypeBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.properties)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmProperties202609ObjectTypeBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params).batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmProperties202609ObjectTypeBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']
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
    const mutationDefaults = getPostCrmProperties202609ObjectTypeBatchArchiveMutationOptions<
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

export function getPostCrmProperties202609ObjectTypeBatchCreateMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/batch/create', 'POST'] as const
}

export function getPostCrmProperties202609ObjectTypeBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.properties)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmProperties202609ObjectTypeBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params).batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmProperties202609ObjectTypeBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']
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
    const mutationDefaults = getPostCrmProperties202609ObjectTypeBatchCreateMutationOptions<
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

export function getPostCrmProperties202609ObjectTypeBatchReadMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/batch/read', 'POST'] as const
}

export function getPostCrmProperties202609ObjectTypeBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.properties)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmProperties202609ObjectTypeBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params).batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmProperties202609ObjectTypeBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']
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
    const mutationDefaults = getPostCrmProperties202609ObjectTypeBatchReadMutationOptions<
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

export function getCrmProperties202609ObjectTypeGroupsQueryKey(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/properties/2026-09/{objectType}/groups', params, keyArgs] as const
}

export function getCrmProperties202609ObjectTypeGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmProperties202609ObjectTypeGroupsQueryKey>
  >({
    queryKey: getCrmProperties202609ObjectTypeGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.properties['2026-09'](params).groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrmProperties202609ObjectTypeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmProperties202609ObjectTypeGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmProperties202609ObjectTypeGroupsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostCrmProperties202609ObjectTypeGroupsMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/groups', 'POST'] as const
}

export function getPostCrmProperties202609ObjectTypeGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.properties)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmProperties202609ObjectTypeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params).groups.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostCrmProperties202609ObjectTypeGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']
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
    const mutationDefaults = getPostCrmProperties202609ObjectTypeGroupsMutationOptions<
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

export function getCrmProperties202609ObjectTypeGroupsGroupNameQueryKey(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/properties/2026-09/{objectType}/groups/{groupName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCrmProperties202609ObjectTypeGroupsGroupNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmProperties202609ObjectTypeGroupsGroupNameQueryKey>
  >({
    queryKey: getCrmProperties202609ObjectTypeGroupsGroupNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.properties['2026-09'](params)
        .groups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmProperties202609ObjectTypeGroupsGroupName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmProperties202609ObjectTypeGroupsGroupNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmProperties202609ObjectTypeGroupsGroupNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCrmProperties202609ObjectTypeGroupsGroupNameMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/groups/{groupName}', 'DELETE'] as const
}

export function getDeleteCrmProperties202609ObjectTypeGroupsGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmProperties202609ObjectTypeGroupsGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params)
        .groups(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCrmProperties202609ObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.properties)['2026-09']>['groups']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['delete']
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
    const mutationDefaults = getDeleteCrmProperties202609ObjectTypeGroupsGroupNameMutationOptions<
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

export function getPatchCrmProperties202609ObjectTypeGroupsGroupNameMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/groups/{groupName}', 'PATCH'] as const
}

export function getPatchCrmProperties202609ObjectTypeGroupsGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmProperties202609ObjectTypeGroupsGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params)
        .groups(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchCrmProperties202609ObjectTypeGroupsGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['patch']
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
    const mutationDefaults = getPatchCrmProperties202609ObjectTypeGroupsGroupNameMutationOptions<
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

export function getCrmProperties202609ObjectTypePropertyNameQueryKey(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/properties/2026-09/{objectType}/{propertyName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCrmProperties202609ObjectTypePropertyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmProperties202609ObjectTypePropertyNameQueryKey>
  >({
    queryKey: getCrmProperties202609ObjectTypePropertyNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.properties['2026-09'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrmProperties202609ObjectTypePropertyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmProperties202609ObjectTypePropertyNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmProperties202609ObjectTypePropertyNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCrmProperties202609ObjectTypePropertyNameMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/{propertyName}', 'DELETE'] as const
}

export function getDeleteCrmProperties202609ObjectTypePropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmProperties202609ObjectTypePropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCrmProperties202609ObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']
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
    const mutationDefaults = getDeleteCrmProperties202609ObjectTypePropertyNameMutationOptions<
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

export function getPatchCrmProperties202609ObjectTypePropertyNameMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}/{propertyName}', 'PATCH'] as const
}

export function getPatchCrmProperties202609ObjectTypePropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmProperties202609ObjectTypePropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.properties['2026-09'](params)(params2).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchCrmProperties202609ObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.properties)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']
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
    const mutationDefaults = getPatchCrmProperties202609ObjectTypePropertyNameMutationOptions<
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
