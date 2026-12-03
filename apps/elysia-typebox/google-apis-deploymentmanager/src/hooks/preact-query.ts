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

export function getDeploymentmanagerKey() {
  return ['deploymentmanager'] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes',
    params,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.deploymentmanager.v2beta.projects
          >['global']['compositeTypes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey>
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.compositeTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes',
    'POST',
  ] as const
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.deploymentmanager.v2beta.projects
          >['global']['compositeTypes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.compositeTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['compositeTypes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.deploymentmanager.v2beta.projects
            >['global']['compositeTypes']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.deploymentmanager.v2beta.projects
            >['global']['compositeTypes']['post']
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
    getPostDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesMutationOptions<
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

export function getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    params,
    params2,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryKey
    >
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.compositeTypes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['compositeTypes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['compositeTypes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    'PUT',
  ] as const
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.compositeTypes(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['compositeTypes']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']
            >['put']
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
    getPutDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationOptions<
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

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    'DELETE',
  ] as const
}

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.compositeTypes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['compositeTypes']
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
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']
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
    getDeleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationOptions<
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

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    'PATCH',
  ] as const
}

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.compositeTypes(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['compositeTypes']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['compositeTypes']
            >['patch']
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
    getPatchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeMutationOptions<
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

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments',
    params,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.deploymentmanager.v2beta.projects
          >['global']['deployments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryKey>
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalDeployments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['deployments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalDeployments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['deployments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments',
    'POST',
  ] as const
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.deploymentmanager.v2beta.projects
          >['global']['deployments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentmanagerV2betaProjectsProjectGlobalDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['deployments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.deploymentmanager.v2beta.projects
            >['global']['deployments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.deploymentmanager.v2beta.projects
            >['global']['deployments']['post']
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
    getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsMutationOptions<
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

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    params,
    params2,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryKey>
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    'PUT',
  ] as const
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['put']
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
    getPutDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationOptions<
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

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    'DELETE',
  ] as const
}

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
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
    getDeleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationOptions<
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

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    'PATCH',
  ] as const
}

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['patch']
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
    getPatchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentMutationOptions<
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

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/cancelPreview',
    'POST',
  ] as const
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['cancelPreview']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['cancelPreview']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['cancelPreview']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['cancelPreview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .cancelPreview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreview<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['cancelPreview']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['cancelPreview']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['cancelPreview']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['cancelPreview']['post']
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
    getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewMutationOptions<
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

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['manifests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/manifests',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['manifests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['manifests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryKey
    >
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .manifests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['manifests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['manifests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['manifests']
  >[0],
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/manifests/{manifest}',
    params,
    params2,
    params3,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['manifests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['manifests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['manifests']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['manifests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey
    >
  >({
    queryKey:
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .manifests(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['manifests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['manifests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['manifests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['manifests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['manifests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['manifests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['manifests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['manifests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['resources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/resources',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['resources']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['resources']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey
    >
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['resources']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['resources']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['resources']
  >[0],
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/resources/{resource}',
    params,
    params2,
    params3,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['resources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['resources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['resources']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['resources']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey
    >
  >({
    queryKey:
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .resources(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['resources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['resources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['resources']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['resources']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['resources']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['resources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['resources']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['resources']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/stop',
    'POST',
  ] as const
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['stop']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['stop']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['stop']['post']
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
    getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopMutationOptions<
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

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['getIamPolicy']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{resource}/getIamPolicy',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['getIamPolicy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['getIamPolicy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['getIamPolicy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['getIamPolicy']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryKey
    >
  >({
    queryKey:
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .getIamPolicy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['getIamPolicy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['getIamPolicy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['getIamPolicy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['getIamPolicy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['getIamPolicy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['getIamPolicy']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['getIamPolicy']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['getIamPolicy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{resource}/setIamPolicy',
    'POST',
  ] as const
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['setIamPolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['setIamPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['setIamPolicy']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['setIamPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .setIamPolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['setIamPolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['setIamPolicy']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['setIamPolicy']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['setIamPolicy']['post']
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
    getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyMutationOptions<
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

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{resource}/testIamPermissions',
    'POST',
  ] as const
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['testIamPermissions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
          >['testIamPermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['testIamPermissions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['testIamPermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.deployments(params2)
        .testIamPermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['testIamPermissions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
              >['testIamPermissions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['testIamPermissions']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
            >['testIamPermissions']['post']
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
    getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsMutationOptions<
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

export function getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/operations',
    params,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryKey>
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalOperations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['operations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalOperations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['operations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
  >[0],
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/operations/{operation}',
    params,
    params2,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey>
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.operations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders',
    params,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.deploymentmanager.v2beta.projects
          >['global']['typeProviders']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey>
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.typeProviders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['typeProviders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['typeProviders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders',
    'POST',
  ] as const
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.deploymentmanager.v2beta.projects
          >['global']['typeProviders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.typeProviders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.deploymentmanager.v2beta.projects
        >['global']['typeProviders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.deploymentmanager.v2beta.projects
              >['global']['typeProviders']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.deploymentmanager.v2beta.projects
            >['global']['typeProviders']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.deploymentmanager.v2beta.projects
            >['global']['typeProviders']['post']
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
    getPostDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersMutationOptions<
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

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    params,
    params2,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryKey
    >
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.typeProviders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    'PUT',
  ] as const
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.typeProviders(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
            >['put']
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
    getPutDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationOptions<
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

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    'DELETE',
  ] as const
}

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.typeProviders(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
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
    getDeleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationOptions<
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

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    'PATCH',
  ] as const
}

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.typeProviders(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
            >['patch']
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
    getPatchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderMutationOptions<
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

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['types']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}/types',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['types']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryKey
    >
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.typeProviders(params2)
        .types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['types']
  >[0],
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}/types/{type}',
    params,
    params2,
    params3,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['types']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['types']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['types']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
            >['types']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey
    >
  >({
    queryKey:
      getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.typeProviders(params2)
        .types(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['types']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['types']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['types']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['typeProviders']
                >['types']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['types']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
          >['types']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['types']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['typeProviders']
                >['types']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/types',
    params,
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey>
  >({
    queryKey: getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(params)
        .global.types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentmanagerV2betaProjectsProjectGlobalTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentmanagerV2betaProjectsProjectGlobalTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
