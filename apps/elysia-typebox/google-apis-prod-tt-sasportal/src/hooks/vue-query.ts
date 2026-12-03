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

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getV1alpha1CustomersQueryKey(
  options?: Parameters<typeof client.v1alpha1.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/customers', keyArgs] as const
}

export function getV1alpha1CustomersQueryOptions(
  options?: Parameters<typeof client.v1alpha1.customers.get>[0],
) {
  return {
    queryKey: getV1alpha1CustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1alpha1.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1Customers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1alpha1.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1alpha1.customers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1alpha1.customers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1alpha1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1alpha1CustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1alpha1.customers.get({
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

export function getPostV1alpha1CustomersProvisionDeploymentMutationKey() {
  return ['v1alpha1', '/v1alpha1/customers:provisionDeployment', 'POST'] as const
}

export function getPostV1alpha1CustomersProvisionDeploymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1CustomersProvisionDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1['customers:provisionDeployment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1CustomersProvisionDeployment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1alpha1)['customers:provisionDeployment']['post']>[0]
            options?: Parameters<
              (typeof client.v1alpha1)['customers:provisionDeployment']['post']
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
  const mutationDefaults = getPostV1alpha1CustomersProvisionDeploymentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1InstallerGenerateSecretMutationKey() {
  return ['v1alpha1', '/v1alpha1/installer:generateSecret', 'POST'] as const
}

export function getPostV1alpha1InstallerGenerateSecretMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['installer:generateSecret']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['installer:generateSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1InstallerGenerateSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1['installer:generateSecret'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1InstallerGenerateSecret<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['installer:generateSecret']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1alpha1)['installer:generateSecret']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['installer:generateSecret']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1InstallerGenerateSecretMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1InstallerValidateMutationKey() {
  return ['v1alpha1', '/v1alpha1/installer:validate', 'POST'] as const
}

export function getPostV1alpha1InstallerValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['installer:validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['installer:validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1InstallerValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1['installer:validate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1InstallerValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['installer:validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1alpha1)['installer:validate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['installer:validate']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1InstallerValidateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1PoliciesGetMutationKey() {
  return ['v1alpha1', '/v1alpha1/policies:get', 'POST'] as const
}

export function getPostV1alpha1PoliciesGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['policies:get']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1PoliciesGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1['policies:get'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1PoliciesGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1alpha1)['policies:get']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['policies:get']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1PoliciesGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1PoliciesSetMutationKey() {
  return ['v1alpha1', '/v1alpha1/policies:set', 'POST'] as const
}

export function getPostV1alpha1PoliciesSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:set']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['policies:set']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1PoliciesSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1['policies:set'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1PoliciesSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:set']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1alpha1)['policies:set']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['policies:set']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1PoliciesSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1PoliciesTestMutationKey() {
  return ['v1alpha1', '/v1alpha1/policies:test', 'POST'] as const
}

export function getPostV1alpha1PoliciesTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1alpha1)['policies:test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[0]
      options?: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1PoliciesTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1['policies:test'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1PoliciesTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1alpha1)['policies:test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1alpha1)['policies:test']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[0]
            options?: Parameters<(typeof client.v1alpha1)['policies:test']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1PoliciesTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
) {
  return ['v1alpha1', '/v1alpha1/{name}', toValue(params)] as const
}

export function getV1alpha1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'DELETE'] as const
}

export function getDeleteV1alpha1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1alpha1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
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
  const mutationDefaults = getDeleteV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'PATCH'] as const
}

export function getPatchV1alpha1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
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
  const mutationDefaults = getPatchV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/deployments', toValue(params), keyArgs] as const
}

export function getV1alpha1ParentDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1ParentDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1ParentDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1ParentDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1ParentDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentDeploymentsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/deployments', 'POST'] as const
}

export function getPostV1alpha1ParentDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['deployments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['deployments']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1ParentDeploymentsMutationOptions<TError, TOnMutateResult>(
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

export function getV1alpha1ParentDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/devices', toValue(params), keyArgs] as const
}

export function getV1alpha1ParentDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1ParentDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1ParentDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1ParentDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1ParentDevicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentDevicesMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/devices', 'POST'] as const
}

export function getPostV1alpha1ParentDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['devices']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1ParentDevicesMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1alpha1ParentDevicesCreateSignedMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/devices:createSigned', 'POST'] as const
}

export function getPostV1alpha1ParentDevicesCreateSignedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentDevicesCreateSignedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        ['devices:createSigned'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentDevicesCreateSigned<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1alpha1>['devices:createSigned']['post']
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
  const mutationDefaults = getPostV1alpha1ParentDevicesCreateSignedMutationOptions<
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

export function getV1alpha1ParentNodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/nodes', toValue(params), keyArgs] as const
}

export function getV1alpha1ParentNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alpha1ParentNodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha1(toValue(params))
        .nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alpha1ParentNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alpha1ParentNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alpha1ParentNodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha1(toValue(params))
          .nodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentNodesMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/nodes', 'POST'] as const
}

export function getPostV1alpha1ParentNodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(toValue(params)).nodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['nodes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha1>['nodes']['post']>[1]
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
  const mutationDefaults = getPostV1alpha1ParentNodesMutationOptions<TError, TOnMutateResult>(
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
