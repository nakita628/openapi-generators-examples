import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global'] as const
}

export function getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalQueryKey>
  >({
    queryKey: getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.workflowengine.api.v1.workflows.global.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global', 'POST'] as const
}

export function getPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['post']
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
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.workflowengine.api.v1.workflows.global.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']['post']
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
    const mutationDefaults = getPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalMutationOptions<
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

export function getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdQueryKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/{id}', params] as const
}

export function getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
  >[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.workflowengine.api.v1.workflows
        .global(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/{id}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.workflowengine.api.v1.workflows
        .global(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
              >['put']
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
    const mutationDefaults = getPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.workflowengine.api.v1.workflows
        .global(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['global']
              >['delete']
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
      getDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdMutationOptions<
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

export function getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user'] as const
}

export function getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserQueryKey>
  >({
    queryKey: getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.workflowengine.api.v1.workflows.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user', 'POST'] as const
}

export function getPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['post']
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
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.workflowengine.api.v1.workflows.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']['post']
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
    const mutationDefaults = getPostOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserMutationOptions<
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

export function getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdQueryKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/{id}', params] as const
}

export function getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
  >[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdQueryKey>
  >({
    queryKey: getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.workflowengine.api.v1.workflows
        .user(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/{id}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.workflowengine.api.v1.workflows
        .user(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
              >['put']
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
    const mutationDefaults = getPutOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.workflowengine.api.v1.workflows
        .user(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['workflowengine']['api']['v1']['workflows']['user']
              >['delete']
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
    const mutationDefaults = getDeleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdMutationOptions<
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
