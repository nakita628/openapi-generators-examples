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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ProjectsProjectLocationsLocationApisQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectLocationsLocationApisQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationApisQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationApis<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectLocationsLocationApisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectLocationsLocationApisQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .apis.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectLocationsLocationApisMutationKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/apis', 'POST'] as const
}

export function getPostV1ProjectsProjectLocationsLocationApisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectLocationsLocationApisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectLocationsLocationApis<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectLocationsLocationApisMutationOptions<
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

export function getV1ProjectsProjectLocationsLocationApisApiQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1ProjectsProjectLocationsLocationApisApiQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationApisApiQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationApisApi<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getV1ProjectsProjectLocationsLocationApisApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectLocationsLocationApisApiQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .apis(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiMutationKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/apis/{api}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectLocationsLocationApisApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getDeleteV1ProjectsProjectLocationsLocationApisApiMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiMutationKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/apis/{api}', 'PATCH'] as const
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ProjectsProjectLocationsLocationApisApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPatchV1ProjectsProjectLocationsLocationApisApiMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectLocationsLocationApisApiDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectLocationsLocationApisApiDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['deployments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationApisApiDeploymentsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationApisApiDeployments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getV1ProjectsProjectLocationsLocationApisApiDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectLocationsLocationApisApiDeploymentsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .apis(toValue(params3))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectLocationsLocationApisApiDeploymentsMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments',
    'POST',
  ] as const
}

export function getPostV1ProjectsProjectLocationsLocationApisApiDeploymentsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectLocationsLocationApisApiDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostV1ProjectsProjectLocationsLocationApisApiDeploymentsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .deployments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['deployments']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['deployments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['deployments']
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
        getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .apis(toValue(params3))
          .deployments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    'DELETE',
  ] as const
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .deployments(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['deployments']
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
    getDeleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    'PATCH',
  ] as const
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .deployments(toValue(params4))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['deployments']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['deployments']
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
    getPatchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectLocationsLocationApisApiVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectLocationsLocationApisApiVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
    >['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationApisApiVersionsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationApisApiVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getV1ProjectsProjectLocationsLocationApisApiVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
      >['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectLocationsLocationApisApiVersionsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .apis(toValue(params3))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectLocationsLocationApisApiVersionsMutationKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/apis/{api}/versions', 'POST'] as const
}

export function getPostV1ProjectsProjectLocationsLocationApisApiVersionsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectLocationsLocationApisApiVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPostV1ProjectsProjectLocationsLocationApisApiVersionsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectLocationsLocationApisApiVersionsVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV1ProjectsProjectLocationsLocationApisApiVersionsVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationApisApiVersionsVersionQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationApisApiVersionsVersion<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectLocationsLocationApisApiVersionsVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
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
        getV1ProjectsProjectLocationsLocationApisApiVersionsVersionQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .apis(toValue(params3))
          .versions(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    'DELETE',
  ] as const
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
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
    getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    'PATCH',
  ] as const
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions(toValue(params4))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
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
    getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >['specs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions(toValue(params4))
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
                >['specs']['get']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
                >['specs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .apis(toValue(params3))
          .versions(toValue(params4))
          .specs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs',
    'POST',
  ] as const
}

export function getPostV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions(toValue(params4))
        .specs.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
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
                    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                  >['versions']
                >['specs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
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
    getPostV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions(toValue(params4))
        .specs(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']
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
                      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                    >['versions']
                  >['specs']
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
                      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
                    >['versions']
                  >['specs']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .apis(toValue(params3))
          .versions(toValue(params4))
          .specs(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    'DELETE',
  ] as const
}

export function getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions(toValue(params4))
        .specs(toValue(params5))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']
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
    getDeleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    'PATCH',
  ] as const
}

export function getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .apis(toValue(params3))
        .versions(toValue(params4))
        .specs(toValue(params5))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']>['versions']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['apis']
        >['versions']
      >['specs']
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
    getPatchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectLocationsLocationArtifactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/artifacts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectLocationsLocationArtifactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationArtifactsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .artifacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationArtifacts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectLocationsLocationArtifactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectLocationsLocationArtifactsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .artifacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectLocationsLocationArtifactsMutationKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/artifacts', 'POST'] as const
}

export function getPostV1ProjectsProjectLocationsLocationArtifactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectLocationsLocationArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .artifacts.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectLocationsLocationArtifactsMutationOptions<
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

export function getV1ProjectsProjectLocationsLocationArtifactsArtifactQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1ProjectsProjectLocationsLocationArtifactsArtifactQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectLocationsLocationArtifactsArtifactQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .artifacts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectLocationsLocationArtifactsArtifact<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getV1ProjectsProjectLocationsLocationArtifactsArtifactQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectLocationsLocationArtifactsArtifactQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .locations(toValue(params2))
          .artifacts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProjectsProjectLocationsLocationArtifactsArtifactMutationKey() {
  return ['v1', '/v1/projects/{project}/locations/{location}/artifacts/{artifact}', 'PUT'] as const
}

export function getPutV1ProjectsProjectLocationsLocationArtifactsArtifactMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectLocationsLocationArtifactsArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .artifacts(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPutV1ProjectsProjectLocationsLocationArtifactsArtifactMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectLocationsLocationArtifactsArtifactMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
    'DELETE',
  ] as const
}

export function getDeleteV1ProjectsProjectLocationsLocationArtifactsArtifactMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectLocationsLocationArtifactsArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .locations(toValue(params2))
        .artifacts(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['locations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['locations']>['artifacts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteV1ProjectsProjectLocationsLocationArtifactsArtifactMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
