import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDeploymentmanagerKey() {
  return ['deploymentmanager'] as const
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.compositeTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.compositeTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.compositeTypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.compositeTypes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.compositeTypes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.compositeTypes(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.compositeTypes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/compositeTypes/{compositeType}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['compositeTypes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.compositeTypes(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalDeployments<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalDeployments<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/cancelPreview',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .cancelPreview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .manifests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['manifests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .manifests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .manifests(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['manifests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .manifests(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['resources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .resources(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
        >['resources']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .resources(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{deployment}/stop',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['getIamPolicy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .getIamPolicy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
      >['getIamPolicy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .getIamPolicy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{resource}/setIamPolicy',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .setIamPolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/deployments/{resource}/testIamPermissions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.deployments(params2)
          .testIamPermissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalOperationsKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalOperations<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalOperations<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.operations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['operations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.operations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey() {
  return [
    'deploymentmanager',
    '/deploymentmanager/v2beta/projects/{project}/global/typeProviders/{typeProvider}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.deploymentmanager.v2beta.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
      >['types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .types(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['typeProviders']
        >['types']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.typeProviders(params2)
          .types(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeploymentmanagerV2betaProjectsProjectGlobalTypesKey(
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

export function useGetDeploymentmanagerV2betaProjectsProjectGlobalTypes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentmanagerV2betaProjectsProjectGlobalTypes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentmanagerV2betaProjectsProjectGlobalTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.deploymentmanager.v2beta.projects>['global']['types']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentmanager.v2beta
          .projects(params)
          .global.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
