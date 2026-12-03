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

export function getGraphqlKey() {
  return ['graphql'] as const
}

export function getOpenapiJsonKey() {
  return ['openapi.json'] as const
}

export function getServiceCredentialTypesKey() {
  return ['service_credential_types'] as const
}

export function getServiceCredentialsKey() {
  return ['service_credentials'] as const
}

export function getServiceInstancesKey() {
  return ['service_instances'] as const
}

export function getServiceInventoriesKey() {
  return ['service_inventories'] as const
}

export function getServiceOfferingNodesKey() {
  return ['service_offering_nodes'] as const
}

export function getServiceOfferingsKey() {
  return ['service_offerings'] as const
}

export function getServicePlansKey() {
  return ['service_plans'] as const
}

export function getSourcesKey() {
  return ['sources'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getPostGraphqlMutationKey() {
  return ['graphql', '/graphql', 'POST'] as const
}

export function getPostGraphqlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graphql.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graphql.post>[0]
      options?: Parameters<typeof client.graphql.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphqlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graphql.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGraphql<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.graphql.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.graphql.post>[0]
            options?: Parameters<typeof client.graphql.post>[1]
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
  const mutationDefaults = getPostGraphqlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOpenapiJsonQueryKey() {
  return ['openapi.json', '/openapi.json'] as const
}

export function getOpenapiJsonQueryOptions(
  options?: Parameters<(typeof client)['openapi.json']['get']>[0],
) {
  return {
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOpenapiJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOpenapiJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['openapi.json'].get({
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

export function getServiceCredentialTypesQueryKey(
  options?: Parameters<typeof client.service_credential_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_credential_types', '/service_credential_types', keyArgs] as const
}

export function getServiceCredentialTypesQueryOptions(
  options?: Parameters<typeof client.service_credential_types.get>[0],
) {
  return {
    queryKey: getServiceCredentialTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service_credential_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceCredentialTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_credential_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_credential_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_credential_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.service_credential_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceCredentialTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_credential_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceCredentialTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service_credential_types.get({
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

export function getServiceCredentialTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_credential_types>[0]>,
) {
  return ['service_credential_types', '/service_credential_types/{id}', toValue(params)] as const
}

export function getServiceCredentialTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_credential_types>[0]>,
  options?: Parameters<ReturnType<typeof client.service_credential_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceCredentialTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_credential_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceCredentialTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_credential_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceCredentialTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_credential_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceCredentialTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_credential_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServiceCredentialsQueryKey(
  options?: Parameters<typeof client.service_credentials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_credentials', '/service_credentials', keyArgs] as const
}

export function getServiceCredentialsQueryOptions(
  options?: Parameters<typeof client.service_credentials.get>[0],
) {
  return {
    queryKey: getServiceCredentialsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service_credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_credentials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_credentials.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.service_credentials.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceCredentialsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service_credentials.get({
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

export function getServiceCredentialsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_credentials>[0]>,
) {
  return ['service_credentials', '/service_credentials/{id}', toValue(params)] as const
}

export function getServiceCredentialsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_credentials>[0]>,
  options?: Parameters<ReturnType<typeof client.service_credentials>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceCredentialsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_credentials(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceCredentialsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_credentials>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceCredentialsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_credentials>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceCredentialsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_credentials(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServiceInstancesQueryKey(
  options?: Parameters<typeof client.service_instances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_instances', '/service_instances', keyArgs] as const
}

export function getServiceInstancesQueryOptions(
  options?: Parameters<typeof client.service_instances.get>[0],
) {
  return {
    queryKey: getServiceInstancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service_instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_instances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_instances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.service_instances.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_instances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceInstancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service_instances.get({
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

export function getServiceInstancesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_instances>[0]>,
) {
  return ['service_instances', '/service_instances/{id}', toValue(params)] as const
}

export function getServiceInstancesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_instances>[0]>,
  options?: Parameters<ReturnType<typeof client.service_instances>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceInstancesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_instances(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceInstancesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_instances>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceInstancesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_instances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceInstancesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_instances(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServiceInventoriesQueryKey(
  options?: Parameters<typeof client.service_inventories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_inventories', '/service_inventories', keyArgs] as const
}

export function getServiceInventoriesQueryOptions(
  options?: Parameters<typeof client.service_inventories.get>[0],
) {
  return {
    queryKey: getServiceInventoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service_inventories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceInventories<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_inventories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_inventories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_inventories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.service_inventories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceInventoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_inventories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceInventoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service_inventories.get({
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

export function getServiceInventoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>,
) {
  return ['service_inventories', '/service_inventories/{id}', toValue(params)] as const
}

export function getServiceInventoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>,
  options?: Parameters<ReturnType<typeof client.service_inventories>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceInventoriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_inventories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceInventoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceInventoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_inventories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceInventoriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_inventories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostServiceInventoriesIdTagMutationKey() {
  return ['service_inventories', '/service_inventories/{id}/tag', 'POST'] as const
}

export function getPostServiceInventoriesIdTagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.service_inventories>['tag']['post']>[0]
      options?: Parameters<ReturnType<typeof client.service_inventories>['tag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServiceInventoriesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .service_inventories(toValue(params))
        .tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServiceInventoriesIdTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tag']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.service_inventories>['tag']['post']>[0]
            options?: Parameters<ReturnType<typeof client.service_inventories>['tag']['post']>[1]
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
  const mutationDefaults = getPostServiceInventoriesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getServiceInventoriesIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>,
  options?: Parameters<ReturnType<typeof client.service_inventories>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'service_inventories',
    '/service_inventories/{id}/tags',
    toValue(params),
    keyArgs,
  ] as const
}

export function getServiceInventoriesIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>,
  options?: Parameters<ReturnType<typeof client.service_inventories>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceInventoriesIdTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_inventories(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceInventoriesIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceInventoriesIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_inventories>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceInventoriesIdTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_inventories(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostServiceInventoriesIdUntagMutationKey() {
  return ['service_inventories', '/service_inventories/{id}/untag', 'POST'] as const
}

export function getPostServiceInventoriesIdUntagMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['untag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_inventories>['untag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.service_inventories>['untag']['post']>[0]
      options?: Parameters<ReturnType<typeof client.service_inventories>['untag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServiceInventoriesIdUntagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .service_inventories(toValue(params))
        .untag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServiceInventoriesIdUntag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['untag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_inventories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_inventories>['untag']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.service_inventories>['untag']['post']>[0]
            options?: Parameters<ReturnType<typeof client.service_inventories>['untag']['post']>[1]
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
  const mutationDefaults = getPostServiceInventoriesIdUntagMutationOptions<TError, TOnMutateResult>(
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

export function getServiceOfferingNodesQueryKey(
  options?: Parameters<typeof client.service_offering_nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_offering_nodes', '/service_offering_nodes', keyArgs] as const
}

export function getServiceOfferingNodesQueryOptions(
  options?: Parameters<typeof client.service_offering_nodes.get>[0],
) {
  return {
    queryKey: getServiceOfferingNodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service_offering_nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceOfferingNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_offering_nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_offering_nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_offering_nodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.service_offering_nodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceOfferingNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_offering_nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceOfferingNodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service_offering_nodes.get({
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

export function getServiceOfferingNodesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offering_nodes>[0]>,
) {
  return ['service_offering_nodes', '/service_offering_nodes/{id}', toValue(params)] as const
}

export function getServiceOfferingNodesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offering_nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.service_offering_nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceOfferingNodesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_offering_nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceOfferingNodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offering_nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceOfferingNodesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_offering_nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceOfferingNodesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_offering_nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServiceOfferingsQueryKey(
  options?: Parameters<typeof client.service_offerings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_offerings', '/service_offerings', keyArgs] as const
}

export function getServiceOfferingsQueryOptions(
  options?: Parameters<typeof client.service_offerings.get>[0],
) {
  return {
    queryKey: getServiceOfferingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service_offerings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServiceOfferings<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_offerings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_offerings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_offerings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.service_offerings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceOfferingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_offerings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceOfferingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service_offerings.get({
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

export function getServiceOfferingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
) {
  return ['service_offerings', '/service_offerings/{id}', toValue(params)] as const
}

export function getServiceOfferingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.service_offerings>['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceOfferingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_offerings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceOfferingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceOfferingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_offerings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceOfferingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_offerings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostServiceOfferingsIdAppliedInventoriesTagsMutationKey() {
  return ['service_offerings', '/service_offerings/{id}/applied_inventories_tags', 'POST'] as const
}

export function getPostServiceOfferingsIdAppliedInventoriesTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServiceOfferingsIdAppliedInventoriesTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .service_offerings(toValue(params))
        .applied_inventories_tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServiceOfferingsIdAppliedInventoriesTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']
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
  const mutationDefaults = getPostServiceOfferingsIdAppliedInventoriesTagsMutationOptions<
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

export function getPostServiceOfferingsIdOrderMutationKey() {
  return ['service_offerings', '/service_offerings/{id}/order', 'POST'] as const
}

export function getPostServiceOfferingsIdOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['order']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_offerings>['order']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.service_offerings>['order']['post']>[0]
      options?: Parameters<ReturnType<typeof client.service_offerings>['order']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServiceOfferingsIdOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .service_offerings(toValue(params))
        .order.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServiceOfferingsIdOrder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['order']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_offerings>['order']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.service_offerings>['order']['post']>[0]
            options?: Parameters<ReturnType<typeof client.service_offerings>['order']['post']>[1]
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
  const mutationDefaults = getPostServiceOfferingsIdOrderMutationOptions<TError, TOnMutateResult>(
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

export function getServiceOfferingsIdServiceInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.service_offerings>['service_instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'service_offerings',
    '/service_offerings/{id}/service_instances',
    toValue(params),
    keyArgs,
  ] as const
}

export function getServiceOfferingsIdServiceInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.service_offerings>['service_instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceOfferingsIdServiceInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_offerings(toValue(params))
        .service_instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceOfferingsIdServiceInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['service_instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.service_offerings>['service_instances']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.service_offerings>['service_instances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.service_offerings>['service_instances']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceOfferingsIdServiceInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_offerings>['service_instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getServiceOfferingsIdServiceInstancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_offerings(toValue(params))
          .service_instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServiceOfferingsIdServiceOfferingNodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'service_offerings',
    '/service_offerings/{id}/service_offering_nodes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getServiceOfferingsIdServiceOfferingNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getServiceOfferingsIdServiceOfferingNodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_offerings(toValue(params))
        .service_offering_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceOfferingsIdServiceOfferingNodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceOfferingsIdServiceOfferingNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getServiceOfferingsIdServiceOfferingNodesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_offerings(toValue(params))
          .service_offering_nodes.get({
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

export function getServiceOfferingsIdServicePlansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.service_offerings>['service_plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'service_offerings',
    '/service_offerings/{id}/service_plans',
    toValue(params),
    keyArgs,
  ] as const
}

export function getServiceOfferingsIdServicePlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.service_offerings>['service_plans']['get']>[0],
) {
  return {
    queryKey: computed(() => getServiceOfferingsIdServicePlansQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_offerings(toValue(params))
        .service_plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServiceOfferingsIdServicePlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['service_plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.service_offerings>['service_plans']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.service_offerings>['service_plans']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.service_offerings>['service_plans']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceOfferingsIdServicePlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_offerings>['service_plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServiceOfferingsIdServicePlansQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_offerings(toValue(params))
          .service_plans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServicePlansQueryKey(options?: Parameters<typeof client.service_plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_plans', '/service_plans', keyArgs] as const
}

export function getServicePlansQueryOptions(
  options?: Parameters<typeof client.service_plans.get>[0],
) {
  return {
    queryKey: getServicePlansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.service_plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServicePlans<
  TData = Extract<Awaited<ReturnType<typeof client.service_plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.service_plans.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.service_plans.get>>, { error: null }>['data'],
          ReturnType<typeof getServicePlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServicePlansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.service_plans.get({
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

export function getServicePlansIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.service_plans>[0]>,
) {
  return ['service_plans', '/service_plans/{id}', toValue(params)] as const
}

export function getServicePlansIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.service_plans>[0]>,
  options?: Parameters<ReturnType<typeof client.service_plans>['get']>[0],
) {
  return {
    queryKey: computed(() => getServicePlansIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .service_plans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServicePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.service_plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicePlansIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServicePlansIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .service_plans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSourcesQueryKey(options?: Parameters<typeof client.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources', keyArgs] as const
}

export function getSourcesQueryOptions(options?: Parameters<typeof client.sources.get>[0]) {
  return {
    queryKey: getSourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSources<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
          ReturnType<typeof getSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sources.get({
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

export function getSourcesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
) {
  return ['sources', '/sources/{id}', toValue(params)] as const
}

export function getSourcesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSourcesIdIncrementalRefreshMutationKey() {
  return ['sources', '/sources/{id}/incremental_refresh', 'PATCH'] as const
}

export function getPatchSourcesIdIncrementalRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['incremental_refresh']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['incremental_refresh']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['incremental_refresh']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['incremental_refresh']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSourcesIdIncrementalRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sources(toValue(params))
        .incremental_refresh.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSourcesIdIncrementalRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['incremental_refresh']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['incremental_refresh']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sources>['incremental_refresh']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.sources>['incremental_refresh']['patch']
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
  const mutationDefaults = getPatchSourcesIdIncrementalRefreshMutationOptions<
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

export function getPatchSourcesIdRefreshMutationKey() {
  return ['sources', '/sources/{id}/refresh', 'PATCH'] as const
}

export function getPatchSourcesIdRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['refresh']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['refresh']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['refresh']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['refresh']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSourcesIdRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(toValue(params)).refresh.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSourcesIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['refresh']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['refresh']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sources>['refresh']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sources>['refresh']['patch']>[1]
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
  const mutationDefaults = getPatchSourcesIdRefreshMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSourcesIdServiceInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_instances', toValue(params), keyArgs] as const
}

export function getSourcesIdServiceInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesIdServiceInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .service_instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesIdServiceInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesIdServiceInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesIdServiceInstancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .service_instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSourcesIdServiceInventoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_inventories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_inventories', toValue(params), keyArgs] as const
}

export function getSourcesIdServiceInventoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_inventories']['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesIdServiceInventoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .service_inventories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesIdServiceInventories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesIdServiceInventoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_inventories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesIdServiceInventoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .service_inventories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSourcesIdServiceOfferingNodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_offering_nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_offering_nodes', toValue(params), keyArgs] as const
}

export function getSourcesIdServiceOfferingNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_offering_nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesIdServiceOfferingNodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .service_offering_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesIdServiceOfferingNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_offering_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sources>['service_offering_nodes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_offering_nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_offering_nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesIdServiceOfferingNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_offering_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesIdServiceOfferingNodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .service_offering_nodes.get({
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

export function getSourcesIdServiceOfferingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_offerings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_offerings', toValue(params), keyArgs] as const
}

export function getSourcesIdServiceOfferingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_offerings']['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesIdServiceOfferingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .service_offerings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesIdServiceOfferings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesIdServiceOfferingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_offerings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesIdServiceOfferingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .service_offerings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSourcesIdServicePlansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_plans', toValue(params), keyArgs] as const
}

export function getSourcesIdServicePlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['service_plans']['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesIdServicePlansQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .service_plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesIdServicePlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesIdServicePlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesIdServicePlansQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .service_plans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSourcesIdTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/tasks', toValue(params), keyArgs] as const
}

export function getSourcesIdTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesIdTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesIdTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesIdTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions(options?: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.get({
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

export function getTasksQueryKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function getTasksQueryOptions(options?: Parameters<typeof client.tasks.get>[0]) {
  return {
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tasks.get({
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

export function getTasksIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return ['tasks', '/tasks/{id}', toValue(params)] as const
}

export function getTasksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchTasksIdMutationKey() {
  return ['tasks', '/tasks/{id}', 'PATCH'] as const
}

export function getPatchTasksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTasksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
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
  const mutationDefaults = getPatchTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
