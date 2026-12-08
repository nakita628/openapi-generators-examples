import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1ProjectsProjectLocationsLocationApisKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationApis<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationApis<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectLocationsLocationApisKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/apis', 'POST'] as const
}

export function usePostV1ProjectsProjectLocationsLocationApis<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectLocationsLocationApisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationApisApiKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationApisApi<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationApisApi<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/apis/{api}', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectLocationsLocationApisApi<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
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
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectLocationsLocationApisApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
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
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/apis/{api}', 'PATCH'] as const
}

export function usePatchV1ProjectsProjectLocationsLocationApisApi<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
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
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ProjectsProjectLocationsLocationApisApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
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
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationApisApiDeploymentsKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationApisApiDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiDeploymentsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationApisApiDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiDeploymentsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectLocationsLocationApisApiDeploymentsKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments',
    'POST',
  ] as const
}

export function usePostV1ProjectsProjectLocationsLocationApisApiDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['deployments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['deployments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['deployments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectLocationsLocationApisApiDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['deployments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['deployments']['post']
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['deployments']
  >[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['deployments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']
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
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['deployments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .deployments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['deployments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']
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
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['deployments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .deployments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    'DELETE',
  ] as const
}

export function useDeleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['deployments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['deployments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['deployments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .deployments(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    'PATCH',
  ] as const
}

export function usePatchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['deployments']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['deployments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['deployments']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['deployments']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['deployments']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .deployments(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationApisApiVersionsKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationApisApiVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiVersionsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationApisApiVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiVersionsKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectLocationsLocationApisApiVersionsKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/apis/{api}/versions', 'POST'] as const
}

export function usePostV1ProjectsProjectLocationsLocationApisApiVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectLocationsLocationApisApiVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']['post']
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationApisApiVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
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
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationApisApiVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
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
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionKey(
            params,
            params2,
            params3,
            params4,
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    'DELETE',
  ] as const
}

export function useDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    'PATCH',
  ] as const
}

export function usePatchV1ProjectsProjectLocationsLocationApisApiVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >['specs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['specs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .specs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['specs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .specs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs',
    'POST',
  ] as const
}

export function usePostV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['specs']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['specs']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['specs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['specs']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['specs']['post']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .specs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >['specs']
  >[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['specs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >['specs']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']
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
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['specs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .specs(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['specs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >['specs']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']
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
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
          >['versions']
        >['specs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .specs(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    'DELETE',
  ] as const
}

export function useDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['specs']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >['specs']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']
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
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']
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
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']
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
                  ReturnType<
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
                >['specs']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
                >['specs']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .specs(params5)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    'PATCH',
  ] as const
}

export function usePatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
            >['versions']
          >['specs']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >['specs']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']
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
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                >['versions']
              >['specs']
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
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
              >['versions']
            >['specs']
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
                  ReturnType<
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
                >['specs']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
                >['specs']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .apis(params3)
          .versions(params4)
          .specs(params5)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationArtifactsKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/artifacts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationArtifactsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .artifacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationArtifactsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .artifacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectLocationsLocationArtifactsKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/artifacts', 'POST'] as const
}

export function usePostV1ProjectsProjectLocationsLocationArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectLocationsLocationArtifactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .artifacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectLocationsLocationArtifactsArtifactKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
  >[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ProjectsProjectLocationsLocationArtifactsArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationArtifactsArtifactKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .artifacts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectLocationsLocationArtifactsArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectLocationsLocationArtifactsArtifactKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .artifacts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProjectsProjectLocationsLocationArtifactsArtifactKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/artifacts/{artifact}', 'PUT'] as const
}

export function usePutV1ProjectsProjectLocationsLocationArtifactsArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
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
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProjectsProjectLocationsLocationArtifactsArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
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
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .artifacts(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectLocationsLocationArtifactsArtifactKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
    'DELETE',
  ] as const
}

export function useDeleteV1ProjectsProjectLocationsLocationArtifactsArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['locations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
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
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectLocationsLocationArtifactsArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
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
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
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
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .locations(params2)
          .artifacts(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
