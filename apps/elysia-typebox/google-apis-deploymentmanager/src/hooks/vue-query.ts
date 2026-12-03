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

export function getDeploymentmanagerKey() {
  return ['deploymentmanager'] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.compositeTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.compositeTypes.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>) {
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
        .projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.compositeTypes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.compositeTypes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.compositeTypes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.compositeTypes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.compositeTypes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>) {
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
        .projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['manifests']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.deployments(toValue(params2))
        .manifests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['manifests']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['manifests']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.deployments(toValue(params2))
          .manifests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']
    >[0]
  >,
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/manifests/{manifest}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.deployments(toValue(params2))
        .manifests(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.deployments(toValue(params2))
          .manifests(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['resources']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.deployments(toValue(params2))
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['resources']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['resources']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.deployments(toValue(params2))
          .resources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']
    >[0]
  >,
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/resources/{resource}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.deployments(toValue(params2))
        .resources(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.deployments(toValue(params2))
          .resources(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >['getIamPolicy']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.deployments(toValue(params2))
        .getIamPolicy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['getIamPolicy']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
                >['getIamPolicy']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.deployments(toValue(params2))
          .getIamPolicy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['deployments']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/operations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalOperationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
    >[0]
  >,
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/operations/{operation}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.operations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['operations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.deploymentmanager.v2beta.projects
                  >['global']['operations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.operations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.typeProviders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.typeProviders.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>) {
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
        .projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.typeProviders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.typeProviders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.typeProviders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.typeProviders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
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
        .projects(toValue(params))
        .global.typeProviders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['typeProviders']
              >['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >['types']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.typeProviders(toValue(params2))
        .types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.typeProviders(toValue(params2))
          .types.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']
    >[0]
  >,
) {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}/types/{type}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.typeProviders(toValue(params2))
        .types(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.typeProviders(toValue(params2))
          .types(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/types',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentmanager.v2beta
        .projects(toValue(params))
        .global.types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentmanager.v2beta.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['types']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.deploymentmanager.v2beta.projects
                >['global']['types']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDeploymentmanagerV2betaProjectsProjectGlobalTypesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(toValue(params))
          .global.types.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
