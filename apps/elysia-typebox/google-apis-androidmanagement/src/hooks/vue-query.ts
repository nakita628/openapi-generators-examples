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

export function getV1EnterprisesQueryKey(
  options?: Parameters<typeof client.v1.enterprises.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/enterprises', keyArgs] as const
}

export function getV1EnterprisesQueryOptions(
  options?: Parameters<typeof client.v1.enterprises.get>[0],
) {
  return {
    queryKey: getV1EnterprisesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.enterprises.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Enterprises<
  TData = Extract<Awaited<ReturnType<typeof client.v1.enterprises.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.enterprises.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.enterprises.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.enterprises.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EnterprisesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.enterprises.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EnterprisesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.enterprises.get({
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

export function getPostV1EnterprisesMutationKey() {
  return ['v1', '/v1/enterprises', 'POST'] as const
}

export function getPostV1EnterprisesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.enterprises.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.enterprises.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.enterprises.post>[0]
      options?: Parameters<typeof client.v1.enterprises.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EnterprisesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.enterprises.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Enterprises<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.enterprises.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.enterprises.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.enterprises.post>[0]
            options?: Parameters<typeof client.v1.enterprises.post>[1]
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
  const mutationDefaults = getPostV1EnterprisesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SignupUrlsMutationKey() {
  return ['v1', '/v1/signupUrls', 'POST'] as const
}

export function getPostV1SignupUrlsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.signupUrls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.signupUrls.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.signupUrls.post>[0]
      options?: Parameters<typeof client.v1.signupUrls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SignupUrlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.signupUrls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SignupUrls<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.signupUrls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.signupUrls.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.signupUrls.post>[0]
            options?: Parameters<typeof client.v1.signupUrls.post>[1]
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
  const mutationDefaults = getPostV1SignupUrlsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}', toValue(params), keyArgs] as const
}

export function getV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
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
  const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'PATCH'] as const
}

export function getPatchV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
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
  const mutationDefaults = getPatchV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ParentDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/devices', toValue(params), keyArgs] as const
}

export function getV1ParentDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['devices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentDevicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentEnrollmentTokensQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['enrollmentTokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/enrollmentTokens', toValue(params), keyArgs] as const
}

export function getV1ParentEnrollmentTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['enrollmentTokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentEnrollmentTokensQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .enrollmentTokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentEnrollmentTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['enrollmentTokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['enrollmentTokens']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['enrollmentTokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['enrollmentTokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentEnrollmentTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['enrollmentTokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentEnrollmentTokensQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .enrollmentTokens.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentEnrollmentTokensMutationKey() {
  return ['v1', '/v1/{parent}/enrollmentTokens', 'POST'] as const
}

export function getPostV1ParentEnrollmentTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['enrollmentTokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['enrollmentTokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['enrollmentTokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['enrollmentTokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentEnrollmentTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).enrollmentTokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentEnrollmentTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['enrollmentTokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['enrollmentTokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['enrollmentTokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['enrollmentTokens']['post']>[1]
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
  const mutationDefaults = getPostV1ParentEnrollmentTokensMutationOptions<TError, TOnMutateResult>(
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

export function getV1ParentPoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/policies', toValue(params), keyArgs] as const
}

export function getV1ParentPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['policies']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentPoliciesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentPoliciesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .policies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentWebAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['webApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/webApps', toValue(params), keyArgs] as const
}

export function getV1ParentWebAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['webApps']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentWebAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .webApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentWebApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['webApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['webApps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['webApps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['webApps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentWebAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['webApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentWebAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .webApps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentWebAppsMutationKey() {
  return ['v1', '/v1/{parent}/webApps', 'POST'] as const
}

export function getPostV1ParentWebAppsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['webApps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['webApps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['webApps']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['webApps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentWebAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).webApps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentWebApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['webApps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['webApps']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['webApps']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['webApps']['post']>[1]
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
  const mutationDefaults = getPostV1ParentWebAppsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ParentWebTokensMutationKey() {
  return ['v1', '/v1/{parent}/webTokens', 'POST'] as const
}

export function getPostV1ParentWebTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['webTokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['webTokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['webTokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['webTokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentWebTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).webTokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentWebTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['webTokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['webTokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['webTokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['webTokens']['post']>[1]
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
  const mutationDefaults = getPostV1ParentWebTokensMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
