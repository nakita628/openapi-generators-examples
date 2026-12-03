import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getDeploymentsKey() {
  return ['deployments'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getHardwareKey() {
  return ['hardware'] as const
}

export function getModelsKey() {
  return ['models'] as const
}

export function getPredictionsKey() {
  return ['predictions'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getTrainingsKey() {
  return ['trainings'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCollectionsQueryKey() {
  return ['collections', '/collections'] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCollectionsCollectionSlugQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_slug}', params] as const
}

export function getCollectionsCollectionSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionSlugQueryKey>
  >({
    queryKey: getCollectionsCollectionSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCollectionsCollectionSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeploymentsQueryKey() {
  return ['deployments', '/deployments'] as const
}

export function getDeploymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deployments.get>>['error'], null>,
>(options?: Parameters<typeof client.deployments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentsQueryKey>
  >({
    queryKey: getDeploymentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeployments<
  TData = Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deployments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deployments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDeploymentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDeploymentsMutationKey() {
  return ['deployments', '/deployments', 'POST'] as const
}

export function getPostDeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deployments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deployments.post>[0]
      options?: Parameters<typeof client.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deployments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deployments.post>[0]
            options?: Parameters<typeof client.deployments.post>[1]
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
    const mutationDefaults = getPostDeploymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeploymentsDeploymentOwnerDeploymentNameQueryKey(
  params: Parameters<typeof client.deployments>[0],
  params2: Parameters<ReturnType<typeof client.deployments>>[0],
) {
  return [
    'deployments',
    '/deployments/{deployment_owner}/{deployment_name}',
    params,
    params2,
  ] as const
}

export function getDeploymentsDeploymentOwnerDeploymentNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deployments>[0],
  params2: Parameters<ReturnType<typeof client.deployments>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.deployments>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentsDeploymentOwnerDeploymentNameQueryKey>
  >({
    queryKey: getDeploymentsDeploymentOwnerDeploymentNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .deployments(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDeploymentsDeploymentOwnerDeploymentName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.deployments>[0],
  params2: () => Parameters<ReturnType<typeof client.deployments>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeploymentsDeploymentOwnerDeploymentNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.deployments>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDeploymentsDeploymentOwnerDeploymentNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteDeploymentsDeploymentOwnerDeploymentNameMutationKey() {
  return ['deployments', '/deployments/{deployment_owner}/{deployment_name}', 'DELETE'] as const
}

export function getDeleteDeploymentsDeploymentOwnerDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deployments>[0],
  params2: Parameters<ReturnType<typeof client.deployments>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.deployments>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.deployments>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeploymentsDeploymentOwnerDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployments(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDeploymentsDeploymentOwnerDeploymentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.deployments>[0],
  params2: () => Parameters<ReturnType<typeof client.deployments>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.deployments>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.deployments>>['delete']>[1]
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
    const mutationDefaults = getDeleteDeploymentsDeploymentOwnerDeploymentNameMutationOptions<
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

export function getPatchDeploymentsDeploymentOwnerDeploymentNameMutationKey() {
  return ['deployments', '/deployments/{deployment_owner}/{deployment_name}', 'PATCH'] as const
}

export function getPatchDeploymentsDeploymentOwnerDeploymentNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deployments>[0],
  params2: Parameters<ReturnType<typeof client.deployments>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.deployments>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.deployments>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDeploymentsDeploymentOwnerDeploymentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployments(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchDeploymentsDeploymentOwnerDeploymentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.deployments>[0],
  params2: () => Parameters<ReturnType<typeof client.deployments>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.deployments>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.deployments>>['patch']>[1]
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
    const mutationDefaults = getPatchDeploymentsDeploymentOwnerDeploymentNameMutationOptions<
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

export function getPostDeploymentsDeploymentOwnerDeploymentNamePredictionsMutationKey() {
  return [
    'deployments',
    '/deployments/{deployment_owner}/{deployment_name}/predictions',
    'POST',
  ] as const
}

export function getPostDeploymentsDeploymentOwnerDeploymentNamePredictionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.deployments>>['predictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deployments>[0],
  params2: Parameters<ReturnType<typeof client.deployments>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.deployments>>['predictions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.deployments>>['predictions']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.deployments>>['predictions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentsDeploymentOwnerDeploymentNamePredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .deployments(params)(params2)
        .predictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeploymentsDeploymentOwnerDeploymentNamePredictions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.deployments>>['predictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.deployments>[0],
  params2: () => Parameters<ReturnType<typeof client.deployments>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.deployments>>['predictions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.deployments>>['predictions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.deployments>>['predictions']['post']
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
    const mutationDefaults =
      getPostDeploymentsDeploymentOwnerDeploymentNamePredictionsMutationOptions<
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

export function getFilesQueryKey() {
  return ['files', '/files'] as const
}

export function getFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(options?: Parameters<typeof client.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesQueryKey>
  >({
    queryKey: getFilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.files.post>[0]
            options?: Parameters<typeof client.files.post>[1]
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
    const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdQueryKey(params: Parameters<typeof client.files>[0]) {
  return ['files', '/files/{file_id}', params] as const
}

export function getFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdQueryKey>
  >({
    queryKey: getFilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFilesFileIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteFilesFileIdMutationKey() {
  return ['files', '/files/{file_id}', 'DELETE'] as const
}

export function getDeleteFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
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
    const mutationDefaults = getDeleteFilesFileIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFilesFileIdDownloadQueryKey(
  params: Parameters<typeof client.files>[0],
  options: Parameters<ReturnType<typeof client.files>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{file_id}/download', params, keyArgs] as const
}

export function getFilesFileIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.files>[0],
  options: Parameters<ReturnType<typeof client.files>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdDownloadQueryKey>
  >({
    queryKey: getFilesFileIdDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesFileIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.files>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesFileIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.files>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFilesFileIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHardwareQueryKey() {
  return ['hardware', '/hardware'] as const
}

export function getHardwareQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.get>>['error'], null>,
>(options?: Parameters<typeof client.hardware.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hardware.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareQueryKey>
  >({
    queryKey: getHardwareQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardware<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getModelsModelOwnerModelNameQueryKey(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
) {
  return ['models', '/models/{model_owner}/{model_name}', params, params2] as const
}

export function getModelsModelOwnerModelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.models>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelOwnerModelNameQueryKey>
  >({
    queryKey: getModelsModelOwnerModelNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModelsModelOwnerModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModelsModelOwnerModelNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.models>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getModelsModelOwnerModelNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteModelsModelOwnerModelNameMutationKey() {
  return ['models', '/models/{model_owner}/{model_name}', 'DELETE'] as const
}

export function getDeleteModelsModelOwnerModelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.models>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.models>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModelsModelOwnerModelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteModelsModelOwnerModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.models>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.models>>['delete']>[1]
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
    const mutationDefaults = getDeleteModelsModelOwnerModelNameMutationOptions<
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

export function getPatchModelsModelOwnerModelNameMutationKey() {
  return ['models', '/models/{model_owner}/{model_name}', 'PATCH'] as const
}

export function getPatchModelsModelOwnerModelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.models>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.models>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchModelsModelOwnerModelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params)(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchModelsModelOwnerModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.models>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.models>>['patch']>[1]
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
    const mutationDefaults = getPatchModelsModelOwnerModelNameMutationOptions<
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

export function getModelsModelOwnerModelNameExamplesQueryKey(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
) {
  return ['models', '/models/{model_owner}/{model_name}/examples', params, params2] as const
}

export function getModelsModelOwnerModelNameExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.models>>['examples']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['examples']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelOwnerModelNameExamplesQueryKey>
  >({
    queryKey: getModelsModelOwnerModelNameExamplesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)(params2)
        .examples.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModelsModelOwnerModelNameExamples<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['examples']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['examples']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['examples']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModelsModelOwnerModelNameExamplesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.models>>['examples']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getModelsModelOwnerModelNameExamplesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostModelsModelOwnerModelNamePredictionsMutationKey() {
  return ['models', '/models/{model_owner}/{model_name}/predictions', 'POST'] as const
}

export function getPostModelsModelOwnerModelNamePredictionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>>['predictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['predictions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.models>>['predictions']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.models>>['predictions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModelsModelOwnerModelNamePredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(params)(params2).predictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModelsModelOwnerModelNamePredictions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>>['predictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.models>>['predictions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.models>>['predictions']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.models>>['predictions']['post']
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
    const mutationDefaults = getPostModelsModelOwnerModelNamePredictionsMutationOptions<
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

export function getModelsModelOwnerModelNameReadmeQueryKey(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
) {
  return ['models', '/models/{model_owner}/{model_name}/readme', params, params2] as const
}

export function getModelsModelOwnerModelNameReadmeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['readme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['readme']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.models>>['readme']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['readme']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelOwnerModelNameReadmeQueryKey>
  >({
    queryKey: getModelsModelOwnerModelNameReadmeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)(params2)
        .readme.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModelsModelOwnerModelNameReadme<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['readme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['readme']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['readme']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModelsModelOwnerModelNameReadmeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.models>>['readme']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getModelsModelOwnerModelNameReadmeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getModelsModelOwnerModelNameVersionsQueryKey(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
) {
  return ['models', '/models/{model_owner}/{model_name}/versions', params, params2] as const
}

export function getModelsModelOwnerModelNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.models>>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelOwnerModelNameVersionsQueryKey>
  >({
    queryKey: getModelsModelOwnerModelNameVersionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModelsModelOwnerModelNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModelsModelOwnerModelNameVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.models>>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getModelsModelOwnerModelNameVersionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getModelsModelOwnerModelNameVersionsVersionIdQueryKey(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.models>>['versions']>[0],
) {
  return [
    'models',
    '/models/{model_owner}/{model_name}/versions/{version_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getModelsModelOwnerModelNameVersionsVersionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.models>>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModelsModelOwnerModelNameVersionsVersionIdQueryKey>
  >({
    queryKey: getModelsModelOwnerModelNameVersionsVersionIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .models(params)(params2)
        .versions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModelsModelOwnerModelNameVersionsVersionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.models>>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModelsModelOwnerModelNameVersionsVersionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getModelsModelOwnerModelNameVersionsVersionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteModelsModelOwnerModelNameVersionsVersionIdMutationKey() {
  return ['models', '/models/{model_owner}/{model_name}/versions/{version_id}', 'DELETE'] as const
}

export function getDeleteModelsModelOwnerModelNameVersionsVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.models>>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModelsModelOwnerModelNameVersionsVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .models(params)(params2)
        .versions(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteModelsModelOwnerModelNameVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.models>>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['delete']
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
    const mutationDefaults = getDeleteModelsModelOwnerModelNameVersionsVersionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostModelsModelOwnerModelNameVersionsVersionIdTrainingsMutationKey() {
  return [
    'models',
    '/models/{model_owner}/{model_name}/versions/{version_id}/trainings',
    'POST',
  ] as const
}

export function getPostModelsModelOwnerModelNameVersionsVersionIdTrainingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['trainings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.models>>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['trainings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['trainings']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['trainings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModelsModelOwnerModelNameVersionsVersionIdTrainingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .models(params)(params2)
        .versions(params3)
        .trainings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostModelsModelOwnerModelNameVersionsVersionIdTrainings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.models>>['versions']>['trainings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  params2: () => Parameters<ReturnType<typeof client.models>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.models>>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.models>>['versions']
                >['trainings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.models>>['versions']
              >['trainings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.models>>['versions']
              >['trainings']['post']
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
    const mutationDefaults =
      getPostModelsModelOwnerModelNameVersionsVersionIdTrainingsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPredictionsQueryKey(options?: Parameters<typeof client.predictions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predictions', '/predictions', keyArgs] as const
}

export function getPredictionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(options?: Parameters<typeof client.predictions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPredictionsQueryKey>
  >({
    queryKey: getPredictionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.predictions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPredictions<
  TData = Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPredictionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predictions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPredictionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPredictionsMutationKey() {
  return ['predictions', '/predictions', 'POST'] as const
}

export function getPostPredictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.predictions.post>[0]
      options?: Parameters<typeof client.predictions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.predictions.post>[0]
            options?: Parameters<typeof client.predictions.post>[1]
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
    const mutationDefaults = getPostPredictionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPredictionsPredictionIdQueryKey(
  params: Parameters<typeof client.predictions>[0],
) {
  return ['predictions', '/predictions/{prediction_id}', params] as const
}

export function getPredictionsPredictionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.predictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.predictions>[0],
  options?: Parameters<ReturnType<typeof client.predictions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.predictions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPredictionsPredictionIdQueryKey>
  >({
    queryKey: getPredictionsPredictionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .predictions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPredictionsPredictionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.predictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.predictions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.predictions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPredictionsPredictionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.predictions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPredictionsPredictionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostPredictionsPredictionIdCancelMutationKey() {
  return ['predictions', '/predictions/{prediction_id}/cancel', 'POST'] as const
}

export function getPostPredictionsPredictionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.predictions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.predictions>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.predictions>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.predictions>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPredictionsPredictionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predictions(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPredictionsPredictionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.predictions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.predictions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.predictions>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.predictions>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.predictions>['cancel']['post']>[1]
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
    const mutationDefaults = getPostPredictionsPredictionIdCancelMutationOptions<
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

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTrainingsQueryKey() {
  return ['trainings', '/trainings'] as const
}

export function getTrainingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.trainings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trainings.get>>['error'], null>,
>(options?: Parameters<typeof client.trainings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.trainings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrainingsQueryKey>
  >({
    queryKey: getTrainingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trainings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTrainings<
  TData = Extract<Awaited<ReturnType<typeof client.trainings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trainings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.trainings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTrainingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.trainings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTrainingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTrainingsTrainingIdQueryKey(params: Parameters<typeof client.trainings>[0]) {
  return ['trainings', '/trainings/{training_id}', params] as const
}

export function getTrainingsTrainingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.trainings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trainings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.trainings>[0],
  options?: Parameters<ReturnType<typeof client.trainings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.trainings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrainingsTrainingIdQueryKey>
  >({
    queryKey: getTrainingsTrainingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .trainings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTrainingsTrainingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.trainings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.trainings>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.trainings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.trainings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTrainingsTrainingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.trainings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTrainingsTrainingIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostTrainingsTrainingIdCancelMutationKey() {
  return ['trainings', '/trainings/{training_id}/cancel', 'POST'] as const
}

export function getPostTrainingsTrainingIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.trainings>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.trainings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.trainings>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.trainings>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.trainings>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrainingsTrainingIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.trainings(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTrainingsTrainingIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.trainings>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.trainings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.trainings>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.trainings>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.trainings>['cancel']['post']>[1]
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
    const mutationDefaults = getPostTrainingsTrainingIdCancelMutationOptions<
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

export function getWebhooksDefaultSecretQueryKey() {
  return ['webhooks', '/webhooks/default/secret'] as const
}

export function getWebhooksDefaultSecretQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.default.secret.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.default.secret.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.default.secret.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.webhooks.default.secret.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksDefaultSecretQueryKey>
  >({
    queryKey: getWebhooksDefaultSecretQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.default.secret.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebhooksDefaultSecret<
  TData = Extract<
    Awaited<ReturnType<typeof client.webhooks.default.secret.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.default.secret.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhooks.default.secret.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebhooksDefaultSecretQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.default.secret.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksDefaultSecretQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
