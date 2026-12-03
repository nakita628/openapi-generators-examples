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

export function getCrmObjectSchemasKey() {
  return ['crm-object-schemas'] as const
}

export function getCrmObjectSchemas202609SchemasQueryKey(
  options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm-object-schemas', '/crm-object-schemas/2026-09/schemas', keyArgs] as const
}

export function getCrmObjectSchemas202609SchemasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjectSchemas202609SchemasQueryKey>
  >({
    queryKey: getCrmObjectSchemas202609SchemasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['crm-object-schemas']['2026-09'].schemas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmObjectSchemas202609Schemas<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectSchemas202609SchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmObjectSchemas202609SchemasQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmObjectSchemas202609Schemas<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectSchemas202609SchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmObjectSchemas202609SchemasQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCrmObjectSchemas202609SchemasMutationKey() {
  return ['crm-object-schemas', '/crm-object-schemas/2026-09/schemas', 'POST'] as const
}

export function getPostCrmObjectSchemas202609SchemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>[0]
      options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjectSchemas202609SchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['crm-object-schemas']['2026-09'].schemas.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjectSchemas202609Schemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>[0]
          options?: Parameters<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']['post']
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
  const mutationDefaults = getPostCrmObjectSchemas202609SchemasMutationOptions<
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

export function getPostCrmObjectSchemas202609SchemasBatchReadMutationKey() {
  return ['crm-object-schemas', '/crm-object-schemas/2026-09/schemas/batch/read', 'POST'] as const
}

export function getPostCrmObjectSchemas202609SchemasBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjectSchemas202609SchemasBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['crm-object-schemas']['2026-09'].schemas.batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjectSchemas202609SchemasBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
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
  const mutationDefaults = getPostCrmObjectSchemas202609SchemasBatchReadMutationOptions<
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

export function getCrmObjectSchemas202609SchemasObjectTypeQueryKey(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}',
    params,
    keyArgs,
  ] as const
}

export function getCrmObjectSchemas202609SchemasObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjectSchemas202609SchemasObjectTypeQueryKey>
  >({
    queryKey: getCrmObjectSchemas202609SchemasObjectTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['crm-object-schemas']['2026-09']
        .schemas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmObjectSchemas202609SchemasObjectType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectSchemas202609SchemasObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmObjectSchemas202609SchemasObjectTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmObjectSchemas202609SchemasObjectType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjectSchemas202609SchemasObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmObjectSchemas202609SchemasObjectTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCrmObjectSchemas202609SchemasObjectTypeMutationKey() {
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}',
    'DELETE',
  ] as const
}

export function getDeleteCrmObjectSchemas202609SchemasObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmObjectSchemas202609SchemasObjectTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['crm-object-schemas']['2026-09']
        .schemas(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmObjectSchemas202609SchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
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
  const mutationDefaults = getDeleteCrmObjectSchemas202609SchemasObjectTypeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmObjectSchemas202609SchemasObjectTypeMutationKey() {
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}',
    'PATCH',
  ] as const
}

export function getPatchCrmObjectSchemas202609SchemasObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmObjectSchemas202609SchemasObjectTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['crm-object-schemas']['2026-09']
        .schemas(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmObjectSchemas202609SchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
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
  const mutationDefaults = getPatchCrmObjectSchemas202609SchemasObjectTypeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmObjectSchemas202609SchemasObjectTypeAssociationsMutationKey() {
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}/associations',
    'POST',
  ] as const
}

export function getPostCrmObjectSchemas202609SchemasObjectTypeAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']
        >['associations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']
          >['associations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']
        >['associations']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']
        >['associations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjectSchemas202609SchemasObjectTypeAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['crm-object-schemas']['2026-09']
        .schemas(params)
        .associations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmObjectSchemas202609SchemasObjectTypeAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']
        >['associations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['crm-object-schemas']['2026-09']['schemas']
              >['associations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['crm-object-schemas']['2026-09']['schemas']
            >['associations']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['crm-object-schemas']['2026-09']['schemas']
            >['associations']['post']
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
  const mutationDefaults =
    getPostCrmObjectSchemas202609SchemasObjectTypeAssociationsMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierMutationKey() {
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}/associations/{associationIdentifier}',
    'DELETE',
  ] as const
}

export function getDeleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['crm-object-schemas']['2026-09']
        .schemas(params)
        .associations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client)['crm-object-schemas']['2026-09']['schemas']
                >['associations']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client)['crm-object-schemas']['2026-09']['schemas']
              >['associations']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client)['crm-object-schemas']['2026-09']['schemas']
              >['associations']
            >['delete']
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
  const mutationDefaults =
    getDeleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierMutationOptions<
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
