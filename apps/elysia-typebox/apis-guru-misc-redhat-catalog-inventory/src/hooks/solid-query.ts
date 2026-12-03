import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostGraphql<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.graphql.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.graphql.post>[0]
            options?: Parameters<typeof client.graphql.post>[1]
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
    const mutationDefaults = getPostGraphqlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOpenapiJsonQueryKey() {
  return ['openapi.json', '/openapi.json'] as const
}

export function getOpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiJsonQueryKey>
  >({
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOpenapiJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServiceCredentialTypesQueryKey(
  options?: Parameters<typeof client.service_credential_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_credential_types', '/service_credential_types', keyArgs] as const
}

export function getServiceCredentialTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_credential_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_credential_types.get>>['error'], null>,
>(options?: Parameters<typeof client.service_credential_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.service_credential_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceCredentialTypesQueryKey>
  >({
    queryKey: getServiceCredentialTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service_credential_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServiceCredentialTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_credential_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_credential_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_credential_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceCredentialTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_credential_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceCredentialTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServiceCredentialTypesIdQueryKey(
  params: Parameters<typeof client.service_credential_types>[0],
) {
  return ['service_credential_types', '/service_credential_types/{id}', params] as const
}

export function getServiceCredentialTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service_credential_types>[0],
  options?: Parameters<ReturnType<typeof client.service_credential_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceCredentialTypesIdQueryKey>
  >({
    queryKey: getServiceCredentialTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_credential_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceCredentialTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service_credential_types>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_credential_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceCredentialTypesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_credential_types>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceCredentialTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getServiceCredentialsQueryKey(
  options?: Parameters<typeof client.service_credentials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_credentials', '/service_credentials', keyArgs] as const
}

export function getServiceCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_credentials.get>>['error'], null>,
>(options?: Parameters<typeof client.service_credentials.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.service_credentials.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceCredentialsQueryKey>
  >({
    queryKey: getServiceCredentialsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service_credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServiceCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_credentials.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_credentials.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_credentials.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceCredentialsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServiceCredentialsIdQueryKey(
  params: Parameters<typeof client.service_credentials>[0],
) {
  return ['service_credentials', '/service_credentials/{id}', params] as const
}

export function getServiceCredentialsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service_credentials>[0],
  options?: Parameters<ReturnType<typeof client.service_credentials>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceCredentialsIdQueryKey>
  >({
    queryKey: getServiceCredentialsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_credentials(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceCredentialsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service_credentials>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_credentials>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceCredentialsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_credentials>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceCredentialsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getServiceInstancesQueryKey(
  options?: Parameters<typeof client.service_instances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_instances', '/service_instances', keyArgs] as const
}

export function getServiceInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_instances.get>>['error'], null>,
>(options?: Parameters<typeof client.service_instances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.service_instances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceInstancesQueryKey>
  >({
    queryKey: getServiceInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service_instances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServiceInstances<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_instances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_instances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_instances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_instances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceInstancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServiceInstancesIdQueryKey(
  params: Parameters<typeof client.service_instances>[0],
) {
  return ['service_instances', '/service_instances/{id}', params] as const
}

export function getServiceInstancesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service_instances>[0],
  options?: Parameters<ReturnType<typeof client.service_instances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceInstancesIdQueryKey>
  >({
    queryKey: getServiceInstancesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_instances(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceInstancesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service_instances>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_instances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceInstancesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_instances>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceInstancesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getServiceInventoriesQueryKey(
  options?: Parameters<typeof client.service_inventories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_inventories', '/service_inventories', keyArgs] as const
}

export function getServiceInventoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_inventories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_inventories.get>>['error'], null>,
>(options?: Parameters<typeof client.service_inventories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.service_inventories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceInventoriesQueryKey>
  >({
    queryKey: getServiceInventoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service_inventories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServiceInventories<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_inventories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_inventories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_inventories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceInventoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_inventories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceInventoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServiceInventoriesIdQueryKey(
  params: Parameters<typeof client.service_inventories>[0],
) {
  return ['service_inventories', '/service_inventories/{id}', params] as const
}

export function getServiceInventoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service_inventories>[0],
  options?: Parameters<ReturnType<typeof client.service_inventories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceInventoriesIdQueryKey>
  >({
    queryKey: getServiceInventoriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_inventories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceInventoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service_inventories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_inventories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceInventoriesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_inventories>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceInventoriesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.service_inventories>[0]) {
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
      const { data, error } = await client.service_inventories(params).tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostServiceInventoriesIdTag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.service_inventories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServiceInventoriesIdTagMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getServiceInventoriesIdTagsQueryKey(
  params: Parameters<typeof client.service_inventories>[0],
  options?: Parameters<ReturnType<typeof client.service_inventories>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_inventories', '/service_inventories/{id}/tags', params, keyArgs] as const
}

export function getServiceInventoriesIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service_inventories>[0],
  options?: Parameters<ReturnType<typeof client.service_inventories>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceInventoriesIdTagsQueryKey>
  >({
    queryKey: getServiceInventoriesIdTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_inventories(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceInventoriesIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service_inventories>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_inventories>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceInventoriesIdTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_inventories>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceInventoriesIdTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.service_inventories>[0]) {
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
      const { data, error } = await client.service_inventories(params).untag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostServiceInventoriesIdUntag<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_inventories>['untag']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.service_inventories>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServiceInventoriesIdUntagMutationOptions<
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

export function getServiceOfferingNodesQueryKey(
  options?: Parameters<typeof client.service_offering_nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_offering_nodes', '/service_offering_nodes', keyArgs] as const
}

export function getServiceOfferingNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_offering_nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_offering_nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.service_offering_nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.service_offering_nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceOfferingNodesQueryKey>
  >({
    queryKey: getServiceOfferingNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service_offering_nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServiceOfferingNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_offering_nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_offering_nodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_offering_nodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceOfferingNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_offering_nodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceOfferingNodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServiceOfferingNodesIdQueryKey(
  params: Parameters<typeof client.service_offering_nodes>[0],
) {
  return ['service_offering_nodes', '/service_offering_nodes/{id}', params] as const
}

export function getServiceOfferingNodesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service_offering_nodes>[0],
  options?: Parameters<ReturnType<typeof client.service_offering_nodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceOfferingNodesIdQueryKey>
  >({
    queryKey: getServiceOfferingNodesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_offering_nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceOfferingNodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service_offering_nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_offering_nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceOfferingNodesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_offering_nodes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceOfferingNodesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getServiceOfferingsQueryKey(
  options?: Parameters<typeof client.service_offerings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_offerings', '/service_offerings', keyArgs] as const
}

export function getServiceOfferingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_offerings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_offerings.get>>['error'], null>,
>(options?: Parameters<typeof client.service_offerings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.service_offerings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceOfferingsQueryKey>
  >({
    queryKey: getServiceOfferingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service_offerings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServiceOfferings<
  TData = Extract<
    Awaited<ReturnType<typeof client.service_offerings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_offerings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.service_offerings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceOfferingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_offerings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceOfferingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServiceOfferingsIdQueryKey(
  params: Parameters<typeof client.service_offerings>[0],
) {
  return ['service_offerings', '/service_offerings/{id}', params] as const
}

export function getServiceOfferingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service_offerings>[0],
  options?: Parameters<ReturnType<typeof client.service_offerings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceOfferingsIdQueryKey>
  >({
    queryKey: getServiceOfferingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_offerings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceOfferingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service_offerings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_offerings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceOfferingsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_offerings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceOfferingsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.service_offerings>[0]) {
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
        .service_offerings(params)
        .applied_inventories_tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostServiceOfferingsIdAppliedInventoriesTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.service_offerings>['applied_inventories_tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.service_offerings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServiceOfferingsIdAppliedInventoriesTagsMutationOptions<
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

export function getPostServiceOfferingsIdOrderMutationKey() {
  return ['service_offerings', '/service_offerings/{id}/order', 'POST'] as const
}

export function getPostServiceOfferingsIdOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['order']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.service_offerings>[0]) {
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
      const { data, error } = await client.service_offerings(params).order.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostServiceOfferingsIdOrder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_offerings>['order']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.service_offerings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostServiceOfferingsIdOrderMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getServiceOfferingsIdServiceInstancesQueryKey(
  params: Parameters<typeof client.service_offerings>[0],
  options?: Parameters<ReturnType<typeof client.service_offerings>['service_instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'service_offerings',
    '/service_offerings/{id}/service_instances',
    params,
    keyArgs,
  ] as const
}

export function getServiceOfferingsIdServiceInstancesQueryOptions<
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
  params: Parameters<typeof client.service_offerings>[0],
  options?: Parameters<ReturnType<typeof client.service_offerings>['service_instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_offerings>['service_instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceOfferingsIdServiceInstancesQueryKey>
  >({
    queryKey: getServiceOfferingsIdServiceInstancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_offerings(params)
        .service_instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceOfferingsIdServiceInstances<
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
  params: () => Parameters<typeof client.service_offerings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.service_offerings>['service_instances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceOfferingsIdServiceInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_offerings>['service_instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceOfferingsIdServiceInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getServiceOfferingsIdServiceOfferingNodesQueryKey(
  params: Parameters<typeof client.service_offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'service_offerings',
    '/service_offerings/{id}/service_offering_nodes',
    params,
    keyArgs,
  ] as const
}

export function getServiceOfferingsIdServiceOfferingNodesQueryOptions<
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
  params: Parameters<typeof client.service_offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceOfferingsIdServiceOfferingNodesQueryKey>
  >({
    queryKey: getServiceOfferingsIdServiceOfferingNodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_offerings(params)
        .service_offering_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceOfferingsIdServiceOfferingNodes<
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
  params: () => Parameters<typeof client.service_offerings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getServiceOfferingsIdServiceOfferingNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.service_offerings>['service_offering_nodes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceOfferingsIdServiceOfferingNodesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getServiceOfferingsIdServicePlansQueryKey(
  params: Parameters<typeof client.service_offerings>[0],
  options?: Parameters<ReturnType<typeof client.service_offerings>['service_plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_offerings', '/service_offerings/{id}/service_plans', params, keyArgs] as const
}

export function getServiceOfferingsIdServicePlansQueryOptions<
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
  params: Parameters<typeof client.service_offerings>[0],
  options?: Parameters<ReturnType<typeof client.service_offerings>['service_plans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_offerings>['service_plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceOfferingsIdServicePlansQueryKey>
  >({
    queryKey: getServiceOfferingsIdServicePlansQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_offerings(params)
        .service_plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServiceOfferingsIdServicePlans<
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
  params: () => Parameters<typeof client.service_offerings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.service_offerings>['service_plans']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceOfferingsIdServicePlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_offerings>['service_plans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getServiceOfferingsIdServicePlansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getServicePlansQueryKey(options?: Parameters<typeof client.service_plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service_plans', '/service_plans', keyArgs] as const
}

export function getServicePlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.service_plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_plans.get>>['error'], null>,
>(options?: Parameters<typeof client.service_plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.service_plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicePlansQueryKey>
  >({
    queryKey: getServicePlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.service_plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServicePlans<
  TData = Extract<Awaited<ReturnType<typeof client.service_plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.service_plans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.service_plans.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicePlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.service_plans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicePlansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getServicePlansIdQueryKey(params: Parameters<typeof client.service_plans>[0]) {
  return ['service_plans', '/service_plans/{id}', params] as const
}

export function getServicePlansIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.service_plans>[0],
  options?: Parameters<ReturnType<typeof client.service_plans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicePlansIdQueryKey>
  >({
    queryKey: getServicePlansIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .service_plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createServicePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.service_plans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.service_plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServicePlansIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.service_plans>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicePlansIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSourcesQueryKey(options?: Parameters<typeof client.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources', keyArgs] as const
}

export function getSourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(options?: Parameters<typeof client.sources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesQueryKey>
  >({
    queryKey: getSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSources<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sources.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSourcesIdQueryKey(params: Parameters<typeof client.sources>[0]) {
  return ['sources', '/sources/{id}', params] as const
}

export function getSourcesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesIdQueryKey>
  >({
    queryKey: getSourcesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSourcesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSourcesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.sources>[0]) {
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
      const { data, error } = await client.sources(params).incremental_refresh.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSourcesIdIncrementalRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['incremental_refresh']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSourcesIdIncrementalRefreshMutationOptions<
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

export function getPatchSourcesIdRefreshMutationKey() {
  return ['sources', '/sources/{id}/refresh', 'PATCH'] as const
}

export function getPatchSourcesIdRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['refresh']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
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
      const { data, error } = await client.sources(params).refresh.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSourcesIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['refresh']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSourcesIdRefreshMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSourcesIdServiceInstancesQueryKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_instances', params, keyArgs] as const
}

export function getSourcesIdServiceInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesIdServiceInstancesQueryKey>
  >({
    queryKey: getSourcesIdServiceInstancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .service_instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSourcesIdServiceInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSourcesIdServiceInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_instances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSourcesIdServiceInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSourcesIdServiceInventoriesQueryKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_inventories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_inventories', params, keyArgs] as const
}

export function getSourcesIdServiceInventoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_inventories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesIdServiceInventoriesQueryKey>
  >({
    queryKey: getSourcesIdServiceInventoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .service_inventories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSourcesIdServiceInventories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_inventories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSourcesIdServiceInventoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_inventories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSourcesIdServiceInventoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSourcesIdServiceOfferingNodesQueryKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_offering_nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_offering_nodes', params, keyArgs] as const
}

export function getSourcesIdServiceOfferingNodesQueryOptions<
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
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_offering_nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['service_offering_nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesIdServiceOfferingNodesQueryKey>
  >({
    queryKey: getSourcesIdServiceOfferingNodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .service_offering_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSourcesIdServiceOfferingNodes<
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
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_offering_nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSourcesIdServiceOfferingNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_offering_nodes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSourcesIdServiceOfferingNodesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSourcesIdServiceOfferingsQueryKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_offerings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_offerings', params, keyArgs] as const
}

export function getSourcesIdServiceOfferingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_offerings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesIdServiceOfferingsQueryKey>
  >({
    queryKey: getSourcesIdServiceOfferingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .service_offerings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSourcesIdServiceOfferings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_offerings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSourcesIdServiceOfferingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_offerings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSourcesIdServiceOfferingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSourcesIdServicePlansQueryKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/service_plans', params, keyArgs] as const
}

export function getSourcesIdServicePlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['service_plans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesIdServicePlansQueryKey>
  >({
    queryKey: getSourcesIdServicePlansQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .service_plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSourcesIdServicePlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['service_plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSourcesIdServicePlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['service_plans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSourcesIdServicePlansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSourcesIdTasksQueryKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{id}/tasks', params, keyArgs] as const
}

export function getSourcesIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesIdTasksQueryKey>
  >({
    queryKey: getSourcesIdTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSourcesIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSourcesIdTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['tasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSourcesIdTasksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTasksQueryKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function getTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksQueryKey>
  >({
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTasksIdQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{id}', params] as const
}

export function getTasksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksIdQueryKey>
  >({
    queryKey: getTasksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTasksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTasksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchTasksIdMutationKey() {
  return ['tasks', '/tasks/{id}', 'PATCH'] as const
}

export function getPatchTasksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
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
      const { data, error } = await client.tasks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTasksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchTasksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
