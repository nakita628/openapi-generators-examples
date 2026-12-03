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

export function getApplicationsKey() {
  return ['applications'] as const
}

export function getDeployementstrategiesKey() {
  return ['deployementstrategies'] as const
}

export function getDeploymentstrategiesKey() {
  return ['deploymentstrategies'] as const
}

export function getExtensionassociationsKey() {
  return ['extensionassociations'] as const
}

export function getExtensionsKey() {
  return ['extensions'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getApplicationsQueryKey(options?: Parameters<typeof client.applications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['applications', '/applications', keyArgs] as const
}

export function getApplicationsQueryOptions(
  options?: Parameters<typeof client.applications.get>[0],
) {
  return {
    queryKey: getApplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApplications<
  TData = Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.applications.get>>, { error: null }>['data'],
          ReturnType<typeof getApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.applications.get({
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

export function getPostApplicationsMutationKey() {
  return ['applications', '/applications', 'POST'] as const
}

export function getPostApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.applications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.applications.post>[0]
      options?: Parameters<typeof client.applications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.applications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.applications.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.applications.post>[0]
            options?: Parameters<typeof client.applications.post>[1]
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
  const mutationDefaults = getPostApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApplicationsApplicationIdConfigurationprofilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.applications>['configurationprofiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApplicationsApplicationIdConfigurationprofilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.applications>['configurationprofiles']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApplicationsApplicationIdConfigurationprofilesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationIdConfigurationprofiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['configurationprofiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.applications>['configurationprofiles']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.applications>['configurationprofiles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.applications>['configurationprofiles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApplicationsApplicationIdConfigurationprofilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['configurationprofiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApplicationsApplicationIdConfigurationprofilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .configurationprofiles.get({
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

export function getPostApplicationsApplicationIdConfigurationprofilesMutationKey() {
  return ['applications', '/applications/{ApplicationId}/configurationprofiles', 'POST'] as const
}

export function getPostApplicationsApplicationIdConfigurationprofilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.applications>['configurationprofiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['configurationprofiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.applications>['configurationprofiles']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.applications>['configurationprofiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsApplicationIdConfigurationprofilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsApplicationIdConfigurationprofiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.applications>['configurationprofiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.applications>['configurationprofiles']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.applications>['configurationprofiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.applications>['configurationprofiles']['post']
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
  const mutationDefaults = getPostApplicationsApplicationIdConfigurationprofilesMutationOptions<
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

export function getDeploymentstrategiesQueryKey(
  options?: Parameters<typeof client.deploymentstrategies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploymentstrategies', '/deploymentstrategies', keyArgs] as const
}

export function getDeploymentstrategiesQueryOptions(
  options?: Parameters<typeof client.deploymentstrategies.get>[0],
) {
  return {
    queryKey: getDeploymentstrategiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploymentstrategies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeploymentstrategies<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploymentstrategies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploymentstrategies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.deploymentstrategies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.deploymentstrategies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeploymentstrategiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deploymentstrategies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeploymentstrategiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploymentstrategies.get({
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

export function getPostDeploymentstrategiesMutationKey() {
  return ['deploymentstrategies', '/deploymentstrategies', 'POST'] as const
}

export function getPostDeploymentstrategiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deploymentstrategies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deploymentstrategies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deploymentstrategies.post>[0]
      options?: Parameters<typeof client.deploymentstrategies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentstrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deploymentstrategies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentstrategies<
  TError = Exclude<Awaited<ReturnType<typeof client.deploymentstrategies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deploymentstrategies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deploymentstrategies.post>[0]
            options?: Parameters<typeof client.deploymentstrategies.post>[1]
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
  const mutationDefaults = getPostDeploymentstrategiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApplicationsApplicationIdEnvironmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.applications>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'applications',
    '/applications/{ApplicationId}/environments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApplicationsApplicationIdEnvironmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.applications>['environments']['get']>[0],
) {
  return {
    queryKey: computed(() => getApplicationsApplicationIdEnvironmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationIdEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['environments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.applications>['environments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.applications>['environments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApplicationsApplicationIdEnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['environments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApplicationsApplicationIdEnvironmentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .environments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApplicationsApplicationIdEnvironmentsMutationKey() {
  return ['applications', '/applications/{ApplicationId}/environments', 'POST'] as const
}

export function getPostApplicationsApplicationIdEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['environments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.applications>['environments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['environments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsApplicationIdEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsApplicationIdEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.applications>['environments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.applications>['environments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.applications>['environments']['post']>[1]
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
  const mutationDefaults = getPostApplicationsApplicationIdEnvironmentsMutationOptions<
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

export function getExtensionsQueryKey(options?: Parameters<typeof client.extensions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions', keyArgs] as const
}

export function getExtensionsQueryOptions(options?: Parameters<typeof client.extensions.get>[0]) {
  return {
    queryKey: getExtensionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
          ReturnType<typeof getExtensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtensionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extensions.get({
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

export function getPostExtensionsMutationKey() {
  return ['extensions', '/extensions', 'POST'] as const
}

export function getPostExtensionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.extensions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.extensions.post>[0]
      options?: Parameters<typeof client.extensions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtensions<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.extensions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.extensions.post>[0]
            options?: Parameters<typeof client.extensions.post>[1]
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
  const mutationDefaults = getPostExtensionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtensionassociationsQueryKey(
  options?: Parameters<typeof client.extensionassociations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensionassociations', '/extensionassociations', keyArgs] as const
}

export function getExtensionassociationsQueryOptions(
  options?: Parameters<typeof client.extensionassociations.get>[0],
) {
  return {
    queryKey: getExtensionassociationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extensionassociations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtensionassociations<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensionassociations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensionassociations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensionassociations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.extensionassociations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtensionassociationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extensionassociations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtensionassociationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extensionassociations.get({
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

export function getPostExtensionassociationsMutationKey() {
  return ['extensionassociations', '/extensionassociations', 'POST'] as const
}

export function getPostExtensionassociationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extensionassociations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.extensionassociations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.extensionassociations.post>[0]
      options?: Parameters<typeof client.extensionassociations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtensionassociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensionassociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtensionassociations<
  TError = Exclude<Awaited<ReturnType<typeof client.extensionassociations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensionassociations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.extensionassociations.post>[0]
            options?: Parameters<typeof client.extensionassociations.post>[1]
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
  const mutationDefaults = getPostExtensionassociationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentTypeMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/hostedconfigurationversions#Content-Type',
    'POST',
  ] as const
}

export function getPostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['hostedconfigurationversions#Content-Type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.applications>['configurationprofiles']
          >['hostedconfigurationversions#Content-Type']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['hostedconfigurationversions#Content-Type']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['hostedconfigurationversions#Content-Type']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles(toValue(params2))
        ['hostedconfigurationversions#Content-Type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['hostedconfigurationversions#Content-Type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.applications>['configurationprofiles']
                >['hostedconfigurationversions#Content-Type']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.applications>['configurationprofiles']
              >['hostedconfigurationversions#Content-Type']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.applications>['configurationprofiles']
              >['hostedconfigurationversions#Content-Type']['post']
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
    getPostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentTypeMutationOptions<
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

export function getApplicationsApplicationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
) {
  return ['applications', '/applications/{ApplicationId}', toValue(params)] as const
}

export function getApplicationsApplicationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.applications>['get']>[0],
) {
  return {
    queryKey: computed(() => getApplicationsApplicationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.applications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApplicationsApplicationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApplicationsApplicationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApplicationsApplicationIdMutationKey() {
  return ['applications', '/applications/{ApplicationId}', 'DELETE'] as const
}

export function getDeleteApplicationsApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.applications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApplicationsApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.applications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.applications>['delete']>[1]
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
  const mutationDefaults = getDeleteApplicationsApplicationIdMutationOptions<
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

export function getPatchApplicationsApplicationIdMutationKey() {
  return ['applications', '/applications/{ApplicationId}', 'PATCH'] as const
}

export function getPatchApplicationsApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.applications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.applications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.applications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApplicationsApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applications(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApplicationsApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.applications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.applications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.applications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.applications>['patch']>[1]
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
  const mutationDefaults = getPatchApplicationsApplicationIdMutationOptions<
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

export function getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
) {
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationIdConfigurationprofilesConfigurationProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .configurationprofiles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}',
    'DELETE',
  ] as const
}

export function getDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.applications>['configurationprofiles']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['delete']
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
    getDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdMutationOptions<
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

export function getPatchApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}',
    'PATCH',
  ] as const
}

export function getPatchApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApplicationsApplicationIdConfigurationprofilesConfigurationProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.applications>['configurationprofiles']>['patch']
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
    getPatchApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdMutationOptions<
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

export function getDeleteDeployementstrategiesDeploymentStrategyIdMutationKey() {
  return [
    'deployementstrategies',
    '/deployementstrategies/{DeploymentStrategyId}',
    'DELETE',
  ] as const
}

export function getDeleteDeployementstrategiesDeploymentStrategyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployementstrategies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.deployementstrategies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deployementstrategies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.deployementstrategies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.deployementstrategies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeployementstrategiesDeploymentStrategyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .deployementstrategies(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeployementstrategiesDeploymentStrategyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployementstrategies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deployementstrategies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deployementstrategies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.deployementstrategies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.deployementstrategies>['delete']>[1]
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
  const mutationDefaults = getDeleteDeployementstrategiesDeploymentStrategyIdMutationOptions<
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

export function getApplicationsApplicationIdEnvironmentsEnvironmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
) {
  return [
    'applications',
    '/applications/{ApplicationId}/environments/{EnvironmentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApplicationsApplicationIdEnvironmentsEnvironmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.applications>['environments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApplicationsApplicationIdEnvironmentsEnvironmentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationIdEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApplicationsApplicationIdEnvironmentsEnvironmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.applications>['environments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApplicationsApplicationIdEnvironmentsEnvironmentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .environments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/environments/{EnvironmentId}',
    'DELETE',
  ] as const
}

export function getDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['environments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['environments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsApplicationIdEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.applications>['environments']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.applications>['environments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.applications>['environments']>['delete']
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
    getDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdMutationOptions<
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

export function getPatchApplicationsApplicationIdEnvironmentsEnvironmentIdMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/environments/{EnvironmentId}',
    'PATCH',
  ] as const
}

export function getPatchApplicationsApplicationIdEnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.applications>['environments']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['environments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApplicationsApplicationIdEnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApplicationsApplicationIdEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.applications>['environments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.applications>['environments']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.applications>['environments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.applications>['environments']>['patch']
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
    getPatchApplicationsApplicationIdEnvironmentsEnvironmentIdMutationOptions<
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

export function getExtensionsExtensionIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.extensions>[0]>,
  options?: Parameters<ReturnType<typeof client.extensions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/{ExtensionIdentifier}', toValue(params), keyArgs] as const
}

export function getExtensionsExtensionIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.extensions>[0]>,
  options?: Parameters<ReturnType<typeof client.extensions>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtensionsExtensionIdentifierQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .extensions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useExtensionsExtensionIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extensions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.extensions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.extensions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extensions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extensions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtensionsExtensionIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extensions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExtensionsExtensionIdentifierQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .extensions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteExtensionsExtensionIdentifierMutationKey() {
  return ['extensions', '/extensions/{ExtensionIdentifier}', 'DELETE'] as const
}

export function getDeleteExtensionsExtensionIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.extensions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extensions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.extensions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.extensions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExtensionsExtensionIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExtensionsExtensionIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.extensions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extensions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.extensions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.extensions>['delete']>[1]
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
  const mutationDefaults = getDeleteExtensionsExtensionIdentifierMutationOptions<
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

export function getPatchExtensionsExtensionIdentifierMutationKey() {
  return ['extensions', '/extensions/{ExtensionIdentifier}', 'PATCH'] as const
}

export function getPatchExtensionsExtensionIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.extensions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extensions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.extensions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.extensions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtensionsExtensionIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtensionsExtensionIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.extensions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extensions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.extensions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.extensions>['patch']>[1]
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
  const mutationDefaults = getPatchExtensionsExtensionIdentifierMutationOptions<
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

export function getExtensionassociationsExtensionAssociationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.extensionassociations>[0]>,
) {
  return [
    'extensionassociations',
    '/extensionassociations/{ExtensionAssociationId}',
    toValue(params),
  ] as const
}

export function getExtensionassociationsExtensionAssociationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.extensionassociations>[0]>,
  options?: Parameters<ReturnType<typeof client.extensionassociations>['get']>[0],
) {
  return {
    queryKey: computed(() => getExtensionassociationsExtensionAssociationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .extensionassociations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useExtensionassociationsExtensionAssociationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.extensionassociations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtensionassociationsExtensionAssociationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.extensionassociations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getExtensionassociationsExtensionAssociationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .extensionassociations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteExtensionassociationsExtensionAssociationIdMutationKey() {
  return [
    'extensionassociations',
    '/extensionassociations/{ExtensionAssociationId}',
    'DELETE',
  ] as const
}

export function getDeleteExtensionassociationsExtensionAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.extensionassociations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.extensionassociations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.extensionassociations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteExtensionassociationsExtensionAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .extensionassociations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteExtensionassociationsExtensionAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.extensionassociations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.extensionassociations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.extensionassociations>['delete']>[1]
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
  const mutationDefaults = getDeleteExtensionassociationsExtensionAssociationIdMutationOptions<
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

export function getPatchExtensionassociationsExtensionAssociationIdMutationKey() {
  return [
    'extensionassociations',
    '/extensionassociations/{ExtensionAssociationId}',
    'PATCH',
  ] as const
}

export function getPatchExtensionassociationsExtensionAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.extensionassociations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.extensionassociations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.extensionassociations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExtensionassociationsExtensionAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .extensionassociations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExtensionassociationsExtensionAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.extensionassociations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.extensionassociations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.extensionassociations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.extensionassociations>['patch']>[1]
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
  const mutationDefaults = getPatchExtensionassociationsExtensionAssociationIdMutationOptions<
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

export function getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.applications>['configurationprofiles']
      >['hostedconfigurationversions']
    >[0]
  >,
) {
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/hostedconfigurationversions/{VersionNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.applications>['configurationprofiles']
      >['hostedconfigurationversions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.applications>['configurationprofiles']
      >['hostedconfigurationversions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles(toValue(params2))
        .hostedconfigurationversions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.applications>['configurationprofiles']
          >['hostedconfigurationversions']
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
            ReturnType<typeof client.applications>['configurationprofiles']
          >['hostedconfigurationversions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.applications>['configurationprofiles']
      >['hostedconfigurationversions']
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
                    ReturnType<typeof client.applications>['configurationprofiles']
                  >['hostedconfigurationversions']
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
                    ReturnType<typeof client.applications>['configurationprofiles']
                  >['hostedconfigurationversions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['hostedconfigurationversions']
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
        getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .configurationprofiles(toValue(params2))
          .hostedconfigurationversions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/hostedconfigurationversions/{VersionNumber}',
    'DELETE',
  ] as const
}

export function getDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.applications>['configurationprofiles']
          >['hostedconfigurationversions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.applications>['configurationprofiles']
      >['hostedconfigurationversions']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.applications>['configurationprofiles']
            >['hostedconfigurationversions']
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
            ReturnType<typeof client.applications>['configurationprofiles']
          >['hostedconfigurationversions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.applications>['configurationprofiles']
          >['hostedconfigurationversions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles(toValue(params2))
        .hostedconfigurationversions(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.applications>['configurationprofiles']
          >['hostedconfigurationversions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.applications>['configurationprofiles']
      >['hostedconfigurationversions']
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
                    ReturnType<typeof client.applications>['configurationprofiles']
                  >['hostedconfigurationversions']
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
                  ReturnType<typeof client.applications>['configurationprofiles']
                >['hostedconfigurationversions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.applications>['configurationprofiles']
                >['hostedconfigurationversions']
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
    getDeleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberMutationOptions<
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

export function getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']>[0]
  >,
) {
  return [
    'applications',
    '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments/{DeploymentNumber}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments(toValue(params2))
        .deployments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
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
                  ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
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
        getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .environments(toValue(params2))
          .deployments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments/{DeploymentNumber}',
    'DELETE',
  ] as const
}

export function getDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments(toValue(params2))
        .deployments(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']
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
    getDeleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberMutationOptions<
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

export function getDeploymentstrategiesDeploymentStrategyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentstrategies>[0]>,
) {
  return [
    'deploymentstrategies',
    '/deploymentstrategies/{DeploymentStrategyId}',
    toValue(params),
  ] as const
}

export function getDeploymentstrategiesDeploymentStrategyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentstrategies>[0]>,
  options?: Parameters<ReturnType<typeof client.deploymentstrategies>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeploymentstrategiesDeploymentStrategyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .deploymentstrategies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeploymentstrategiesDeploymentStrategyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploymentstrategies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentstrategies>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentstrategies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploymentstrategies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploymentstrategies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeploymentstrategiesDeploymentStrategyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploymentstrategies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDeploymentstrategiesDeploymentStrategyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .deploymentstrategies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchDeploymentstrategiesDeploymentStrategyIdMutationKey() {
  return ['deploymentstrategies', '/deploymentstrategies/{DeploymentStrategyId}', 'PATCH'] as const
}

export function getPatchDeploymentstrategiesDeploymentStrategyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentstrategies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.deploymentstrategies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploymentstrategies>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deploymentstrategies>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.deploymentstrategies>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDeploymentstrategiesDeploymentStrategyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .deploymentstrategies(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDeploymentstrategiesDeploymentStrategyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentstrategies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deploymentstrategies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploymentstrategies>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.deploymentstrategies>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.deploymentstrategies>['patch']>[1]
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
  const mutationDefaults = getPatchDeploymentstrategiesDeploymentStrategyIdMutationOptions<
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

export function getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'applications',
    '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments(toValue(params2))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.applications>['environments']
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
                  ReturnType<typeof client.applications>['environments']
                >['deployments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .environments(toValue(params2))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments',
    'POST',
  ] as const
}

export function getPostApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .environments(toValue(params2))
        .deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.applications>['environments']>['deployments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.applications>['environments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.applications>['environments']
                >['deployments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.applications>['environments']
              >['deployments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.applications>['environments']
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
    getPostApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsMutationOptions<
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

export function getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.applications>['configurationprofiles']
    >['hostedconfigurationversions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/hostedconfigurationversions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.applications>['configurationprofiles']
    >['hostedconfigurationversions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles(toValue(params2))
        .hostedconfigurationversions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['hostedconfigurationversions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['hostedconfigurationversions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.applications>['configurationprofiles']
                >['hostedconfigurationversions']['get']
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
                  ReturnType<typeof client.applications>['configurationprofiles']
                >['hostedconfigurationversions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.applications>['configurationprofiles']
      >['hostedconfigurationversions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .applications(toValue(params))
          .configurationprofiles(toValue(params2))
          .hostedconfigurationversions.get({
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{ResourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersionMutationKey() {
  return [
    'applications',
    '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/validators#configuration_version',
    'POST',
  ] as const
}

export function getPostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['validators#configuration_version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.applications>['configurationprofiles']
          >['validators#configuration_version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['validators#configuration_version']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['validators#configuration_version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .applications(toValue(params))
        .configurationprofiles(toValue(params2))
        ['validators#configuration_version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.applications>['configurationprofiles']
        >['validators#configuration_version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.applications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.applications>['configurationprofiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.applications>['configurationprofiles']
                >['validators#configuration_version']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.applications>['configurationprofiles']
              >['validators#configuration_version']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.applications>['configurationprofiles']
              >['validators#configuration_version']['post']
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
    getPostApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersionMutationOptions<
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
