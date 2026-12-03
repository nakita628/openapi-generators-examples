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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmProperties202609ObjectTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/properties/2026-09/{objectType}', toValue(params), keyArgs] as const
}

export function getCrmProperties202609ObjectTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmProperties202609ObjectTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.properties['2026-09'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmProperties202609ObjectType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmProperties202609ObjectTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmProperties202609ObjectTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.properties['2026-09'](toValue(params)).get({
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

export function getPostCrmProperties202609ObjectTypeMutationKey() {
  return ['crm', '/crm/properties/2026-09/{objectType}', 'POST'] as const
}

export function getPostCrmProperties202609ObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>) {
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
      const { data, error } = await client.crm.properties['2026-09'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmProperties202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmProperties202609ObjectTypeMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>) {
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
      const { data, error } = await client.crm.properties['2026-09'](
        toValue(params),
      ).batch.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmProperties202609ObjectTypeBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmProperties202609ObjectTypeBatchArchiveMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>) {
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
      const { data, error } = await client.crm.properties['2026-09'](
        toValue(params),
      ).batch.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmProperties202609ObjectTypeBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmProperties202609ObjectTypeBatchCreateMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>) {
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
      const { data, error } = await client.crm.properties['2026-09'](
        toValue(params),
      ).batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmProperties202609ObjectTypeBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmProperties202609ObjectTypeBatchReadMutationOptions<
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

export function getCrmProperties202609ObjectTypeGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/properties/2026-09/{objectType}/groups', toValue(params), keyArgs] as const
}

export function getCrmProperties202609ObjectTypeGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmProperties202609ObjectTypeGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.properties['2026-09'](toValue(params)).groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmProperties202609ObjectTypeGroups<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmProperties202609ObjectTypeGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmProperties202609ObjectTypeGroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.properties['2026-09'](toValue(params)).groups.get({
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>) {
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
      const { data, error } = await client.crm.properties['2026-09'](toValue(params)).groups.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmProperties202609ObjectTypeGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmProperties202609ObjectTypeGroupsMutationOptions<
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

export function getCrmProperties202609ObjectTypeGroupsGroupNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/properties/2026-09/{objectType}/groups/{groupName}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCrmProperties202609ObjectTypeGroupsGroupNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmProperties202609ObjectTypeGroupsGroupNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.properties['2026-09'](toValue(params))
        .groups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmProperties202609ObjectTypeGroupsGroupName<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmProperties202609ObjectTypeGroupsGroupNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmProperties202609ObjectTypeGroupsGroupNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.properties['2026-09'](toValue(params))
          .groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0]
  >,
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
      const { data, error } = await client.crm.properties['2026-09'](toValue(params))
        .groups(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmProperties202609ObjectTypeGroupsGroupName<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmProperties202609ObjectTypeGroupsGroupNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0]
  >,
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
      const { data, error } = await client.crm.properties['2026-09'](toValue(params))
        .groups(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmProperties202609ObjectTypeGroupsGroupName<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>['groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmProperties202609ObjectTypeGroupsGroupNameMutationOptions<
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

export function getCrmProperties202609ObjectTypePropertyNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/properties/2026-09/{objectType}/{propertyName}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCrmProperties202609ObjectTypePropertyNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCrmProperties202609ObjectTypePropertyNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.properties['2026-09'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmProperties202609ObjectTypePropertyName<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmProperties202609ObjectTypePropertyNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmProperties202609ObjectTypePropertyNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.properties['2026-09'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0]>,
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
      const { data, error } = await client.crm.properties['2026-09'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmProperties202609ObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmProperties202609ObjectTypePropertyNameMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0]>,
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
      const { data, error } = await client.crm.properties['2026-09'](toValue(params))(
        toValue(params2),
      ).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmProperties202609ObjectTypePropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.properties)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.properties)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.crm.properties)['2026-09']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmProperties202609ObjectTypePropertyNameMutationOptions<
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
