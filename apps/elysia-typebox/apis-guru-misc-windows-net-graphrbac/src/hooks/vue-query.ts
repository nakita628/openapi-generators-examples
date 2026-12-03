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

export function getTenantIDKey() {
  return ['{tenantID}'] as const
}

export function getTenantIDApplicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/applications', toValue(params), keyArgs] as const
}

export function getTenantIDApplicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['applications']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDApplicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).applications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['applications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDApplicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).applications.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTenantIDApplicationsMutationKey() {
  return ['{tenantID}', '/{tenantID}/applications', 'POST'] as const
}

export function getPostTenantIDApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['applications']['post']>[0]
      options: Parameters<ReturnType<typeof client>['applications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).applications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['applications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['applications']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['applications']['post']>[0]
            options: Parameters<ReturnType<typeof client>['applications']['post']>[1]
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
  const mutationDefaults = getPostTenantIDApplicationsMutationOptions<TError, TOnMutateResult>(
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

export function getTenantIDApplicationsApplicationObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDApplicationsApplicationObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDApplicationsApplicationObjectIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDApplicationsApplicationObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDApplicationsApplicationObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDApplicationsApplicationObjectIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .applications(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTenantIDApplicationsApplicationObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/applications/{applicationObjectId}', 'DELETE'] as const
}

export function getDeleteTenantIDApplicationsApplicationObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['applications']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDApplicationsApplicationObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDApplicationsApplicationObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['applications']>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['delete']>[1]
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
  const mutationDefaults = getDeleteTenantIDApplicationsApplicationObjectIdMutationOptions<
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

export function getPatchTenantIDApplicationsApplicationObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/applications/{applicationObjectId}', 'PATCH'] as const
}

export function getPatchTenantIDApplicationsApplicationObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['applications']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDApplicationsApplicationObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenantIDApplicationsApplicationObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['applications']>['patch']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['patch']>[1]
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
  const mutationDefaults = getPatchTenantIDApplicationsApplicationObjectIdMutationOptions<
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

export function getPostTenantIDApplicationsApplicationObjectIdLinksOwnersMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/$links/owners',
    'POST',
  ] as const
}

export function getPostTenantIDApplicationsApplicationObjectIdLinksOwnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDApplicationsApplicationObjectIdLinksOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .$links.owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDApplicationsApplicationObjectIdLinksOwners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']['post']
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
  const mutationDefaults = getPostTenantIDApplicationsApplicationObjectIdLinksOwnersMutationOptions<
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

export function getDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/$links/owners/{ownerObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .$links.owners(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['$links']['owners']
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
    getDeleteTenantIDApplicationsApplicationObjectIdLinksOwnersOwnerObjectIdMutationOptions<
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

export function getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/keyCredentials',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .keyCredentials.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDApplicationsApplicationObjectIdKeyCredentials<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDApplicationsApplicationObjectIdKeyCredentialsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .applications(toValue(params2))
          .keyCredentials.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchTenantIDApplicationsApplicationObjectIdKeyCredentialsMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/keyCredentials',
    'PATCH',
  ] as const
}

export function getPatchTenantIDApplicationsApplicationObjectIdKeyCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDApplicationsApplicationObjectIdKeyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .keyCredentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenantIDApplicationsApplicationObjectIdKeyCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['applications']>['keyCredentials']['patch']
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
    getPatchTenantIDApplicationsApplicationObjectIdKeyCredentialsMutationOptions<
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

export function getTenantIDApplicationsApplicationObjectIdOwnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/owners',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDApplicationsApplicationObjectIdOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDApplicationsApplicationObjectIdOwnersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .owners.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDApplicationsApplicationObjectIdOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDApplicationsApplicationObjectIdOwnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['applications']>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDApplicationsApplicationObjectIdOwnersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .applications(toValue(params2))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/passwordCredentials',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .passwordCredentials.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDApplicationsApplicationObjectIdPasswordCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDApplicationsApplicationObjectIdPasswordCredentialsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .applications(toValue(params2))
          .passwordCredentials.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchTenantIDApplicationsApplicationObjectIdPasswordCredentialsMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/applications/{applicationObjectId}/passwordCredentials',
    'PATCH',
  ] as const
}

export function getPatchTenantIDApplicationsApplicationObjectIdPasswordCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDApplicationsApplicationObjectIdPasswordCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .applications(toValue(params2))
        .passwordCredentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenantIDApplicationsApplicationObjectIdPasswordCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['applications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['applications']
                >['passwordCredentials']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['applications']>['passwordCredentials']['patch']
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
    getPatchTenantIDApplicationsApplicationObjectIdPasswordCredentialsMutationOptions<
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

export function getTenantIDDeletedApplicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['deletedApplications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/deletedApplications', toValue(params), keyArgs] as const
}

export function getTenantIDDeletedApplicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['deletedApplications']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDDeletedApplicationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).deletedApplications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDDeletedApplications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['deletedApplications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDDeletedApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['deletedApplications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDDeletedApplicationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).deletedApplications.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTenantIDDeletedApplicationsApplicationObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/deletedApplications/{applicationObjectId}', 'DELETE'] as const
}

export function getDeleteTenantIDDeletedApplicationsApplicationObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['deletedApplications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDDeletedApplicationsApplicationObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .deletedApplications(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDDeletedApplicationsApplicationObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['deletedApplications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['deletedApplications']>['delete']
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
  const mutationDefaults = getDeleteTenantIDDeletedApplicationsApplicationObjectIdMutationOptions<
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

export function getPostTenantIDDeletedApplicationsObjectIdRestoreMutationKey() {
  return ['{tenantID}', '/{tenantID}/deletedApplications/{objectId}/restore', 'POST'] as const
}

export function getPostTenantIDDeletedApplicationsObjectIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['deletedApplications']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDDeletedApplicationsObjectIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .deletedApplications(toValue(params2))
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDDeletedApplicationsObjectIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['deletedApplications']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['deletedApplications']>['restore']['post']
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
  const mutationDefaults = getPostTenantIDDeletedApplicationsObjectIdRestoreMutationOptions<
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

export function getTenantIDDomainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/domains', toValue(params), keyArgs] as const
}

export function getTenantIDDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['domains']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDDomainsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).domains.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDDomainsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).domains.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDDomainsDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['domains']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['domains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/domains/{domainName}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDDomainsDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['domains']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['domains']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDDomainsDomainNameQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .domains(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDDomainsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['domains']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['domains']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDDomainsDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['domains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDDomainsDomainNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .domains(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTenantIDGetObjectsByObjectIdsMutationKey() {
  return ['{tenantID}', '/{tenantID}/getObjectsByObjectIds', 'POST'] as const
}

export function getPostTenantIDGetObjectsByObjectIdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['getObjectsByObjectIds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['getObjectsByObjectIds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['getObjectsByObjectIds']['post']>[0]
      options: Parameters<ReturnType<typeof client>['getObjectsByObjectIds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGetObjectsByObjectIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).getObjectsByObjectIds.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDGetObjectsByObjectIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['getObjectsByObjectIds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['getObjectsByObjectIds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['getObjectsByObjectIds']['post']>[0]
            options: Parameters<ReturnType<typeof client>['getObjectsByObjectIds']['post']>[1]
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
  const mutationDefaults = getPostTenantIDGetObjectsByObjectIdsMutationOptions<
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

export function getTenantIDGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/groups', toValue(params), keyArgs] as const
}

export function getTenantIDGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).groups.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTenantIDGroupsMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups', 'POST'] as const
}

export function getPostTenantIDGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['groups']['post']>[0]
      options: Parameters<ReturnType<typeof client>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDGroups<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['groups']['post']>[0]
            options: Parameters<ReturnType<typeof client>['groups']['post']>[1]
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
  const mutationDefaults = getPostTenantIDGroupsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTenantIDGroupsGroupObjectIdLinksMembersMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups/{groupObjectId}/$links/members', 'POST'] as const
}

export function getPostTenantIDGroupsGroupObjectIdLinksMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGroupsGroupObjectIdLinksMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .$links.members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDGroupsGroupObjectIdLinksMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['$links']['members']['post']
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
  const mutationDefaults = getPostTenantIDGroupsGroupObjectIdLinksMembersMutationOptions<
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

export function getDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/groups/{groupObjectId}/$links/members/{memberObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .$links.members(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['$links']['members']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['groups']>['$links']['members']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['$links']['members']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['$links']['members']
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
    getDeleteTenantIDGroupsGroupObjectIdLinksMembersMemberObjectIdMutationOptions<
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

export function getTenantIDGroupsObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/groups/{objectId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDGroupsObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDGroupsObjectIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDGroupsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDGroupsObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDGroupsObjectIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTenantIDGroupsObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups/{objectId}', 'DELETE'] as const
}

export function getDeleteTenantIDGroupsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDGroupsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDGroupsObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['delete']>[1]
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
  const mutationDefaults = getDeleteTenantIDGroupsObjectIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostTenantIDGroupsObjectIdLinksOwnersMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups/{objectId}/$links/owners', 'POST'] as const
}

export function getPostTenantIDGroupsObjectIdLinksOwnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGroupsObjectIdLinksOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .$links.owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDGroupsObjectIdLinksOwners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']['post']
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
  const mutationDefaults = getPostTenantIDGroupsObjectIdLinksOwnersMutationOptions<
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

export function getDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/groups/{objectId}/$links/owners/{ownerObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .$links.owners(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['groups']>['$links']['owners']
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
  const mutationDefaults = getDeleteTenantIDGroupsObjectIdLinksOwnersOwnerObjectIdMutationOptions<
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

export function getPostTenantIDGroupsObjectIdGetMemberGroupsMutationKey() {
  return ['{tenantID}', '/{tenantID}/groups/{objectId}/getMemberGroups', 'POST'] as const
}

export function getPostTenantIDGroupsObjectIdGetMemberGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDGroupsObjectIdGetMemberGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .getMemberGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDGroupsObjectIdGetMemberGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['groups']>['getMemberGroups']['post']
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
  const mutationDefaults = getPostTenantIDGroupsObjectIdGetMemberGroupsMutationOptions<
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

export function getTenantIDGroupsObjectIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/groups/{objectId}/members',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDGroupsObjectIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDGroupsObjectIdMembersQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .members.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDGroupsObjectIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDGroupsObjectIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDGroupsObjectIdMembersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          .members.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDGroupsObjectIdOwnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/groups/{objectId}/owners',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDGroupsObjectIdOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDGroupsObjectIdOwnersQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .groups(toValue(params2))
        .owners.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDGroupsObjectIdOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['groups']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDGroupsObjectIdOwnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['groups']>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDGroupsObjectIdOwnersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .groups(toValue(params2))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTenantIDIsMemberOfMutationKey() {
  return ['{tenantID}', '/{tenantID}/isMemberOf', 'POST'] as const
}

export function getPostTenantIDIsMemberOfMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['isMemberOf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['isMemberOf']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['isMemberOf']['post']>[0]
      options: Parameters<ReturnType<typeof client>['isMemberOf']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDIsMemberOfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).isMemberOf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDIsMemberOf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['isMemberOf']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['isMemberOf']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['isMemberOf']['post']>[0]
            options: Parameters<ReturnType<typeof client>['isMemberOf']['post']>[1]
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
  const mutationDefaults = getPostTenantIDIsMemberOfMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTenantIDMeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['me']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/me', toValue(params), keyArgs] as const
}

export function getTenantIDMeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['me']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDMeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDMe<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['me']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['me']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDMeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).me.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDMeOwnedObjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['me']['ownedObjects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/me/ownedObjects', toValue(params), keyArgs] as const
}

export function getTenantIDMeOwnedObjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['me']['ownedObjects']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDMeOwnedObjectsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).me.ownedObjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDMeOwnedObjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['me']['ownedObjects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDMeOwnedObjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['me']['ownedObjects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDMeOwnedObjectsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).me.ownedObjects.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDOauth2PermissionGrantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/oauth2PermissionGrants', toValue(params), keyArgs] as const
}

export function getTenantIDOauth2PermissionGrantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDOauth2PermissionGrantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).oauth2PermissionGrants.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDOauth2PermissionGrants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDOauth2PermissionGrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDOauth2PermissionGrantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).oauth2PermissionGrants.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTenantIDOauth2PermissionGrantsMutationKey() {
  return ['{tenantID}', '/{tenantID}/oauth2PermissionGrants', 'POST'] as const
}

export function getPostTenantIDOauth2PermissionGrantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['post']>[0]
      options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDOauth2PermissionGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).oauth2PermissionGrants.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDOauth2PermissionGrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['post']>[0]
            options: Parameters<ReturnType<typeof client>['oauth2PermissionGrants']['post']>[1]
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
  const mutationDefaults = getPostTenantIDOauth2PermissionGrantsMutationOptions<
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

export function getDeleteTenantIDOauth2PermissionGrantsObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/oauth2PermissionGrants/{objectId}', 'DELETE'] as const
}

export function getDeleteTenantIDOauth2PermissionGrantsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['oauth2PermissionGrants']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDOauth2PermissionGrantsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .oauth2PermissionGrants(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDOauth2PermissionGrantsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['oauth2PermissionGrants']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['oauth2PermissionGrants']>['delete']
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
  const mutationDefaults = getDeleteTenantIDOauth2PermissionGrantsObjectIdMutationOptions<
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

export function getTenantIDServicePrincipalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['servicePrincipals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/servicePrincipals', toValue(params), keyArgs] as const
}

export function getTenantIDServicePrincipalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['servicePrincipals']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDServicePrincipalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).servicePrincipals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDServicePrincipals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDServicePrincipalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['servicePrincipals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDServicePrincipalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).servicePrincipals.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTenantIDServicePrincipalsMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals', 'POST'] as const
}

export function getPostTenantIDServicePrincipalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['servicePrincipals']['post']>[0]
      options: Parameters<ReturnType<typeof client>['servicePrincipals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDServicePrincipalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).servicePrincipals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDServicePrincipals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['servicePrincipals']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['servicePrincipals']['post']>[0]
            options: Parameters<ReturnType<typeof client>['servicePrincipals']['post']>[1]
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
  const mutationDefaults = getPostTenantIDServicePrincipalsMutationOptions<TError, TOnMutateResult>(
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

export function getTenantIDServicePrincipalsObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDServicePrincipalsObjectIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDServicePrincipalsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDServicePrincipalsObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDServicePrincipalsObjectIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .servicePrincipals(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTenantIDServicePrincipalsObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals/{objectId}', 'DELETE'] as const
}

export function getDeleteTenantIDServicePrincipalsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDServicePrincipalsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDServicePrincipalsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['delete']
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
  const mutationDefaults = getDeleteTenantIDServicePrincipalsObjectIdMutationOptions<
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

export function getPatchTenantIDServicePrincipalsObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals/{objectId}', 'PATCH'] as const
}

export function getPatchTenantIDServicePrincipalsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDServicePrincipalsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenantIDServicePrincipalsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['patch']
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
  const mutationDefaults = getPatchTenantIDServicePrincipalsObjectIdMutationOptions<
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

export function getPostTenantIDServicePrincipalsObjectIdLinksOwnersMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals/{objectId}/$links/owners', 'POST'] as const
}

export function getPostTenantIDServicePrincipalsObjectIdLinksOwnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDServicePrincipalsObjectIdLinksOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .$links.owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDServicePrincipalsObjectIdLinksOwners<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['servicePrincipals']
                >['$links']['owners']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']['post']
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
  const mutationDefaults = getPostTenantIDServicePrincipalsObjectIdLinksOwnersMutationOptions<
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

export function getDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/$links/owners/{ownerObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .$links.owners(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipals']>['$links']['owners']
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
    getDeleteTenantIDServicePrincipalsObjectIdLinksOwnersOwnerObjectIdMutationOptions<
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

export function getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/appRoleAssignedTo',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .appRoleAssignedTo.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDServicePrincipalsObjectIdAppRoleAssignedTo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['servicePrincipals']
                >['appRoleAssignedTo']['get']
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
                  ReturnType<typeof client>['servicePrincipals']
                >['appRoleAssignedTo']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignedTo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDServicePrincipalsObjectIdAppRoleAssignedToQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .servicePrincipals(toValue(params2))
          .appRoleAssignedTo.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/appRoleAssignments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .appRoleAssignments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDServicePrincipalsObjectIdAppRoleAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['servicePrincipals']
                >['appRoleAssignments']['get']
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
                  ReturnType<typeof client>['servicePrincipals']
                >['appRoleAssignments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['appRoleAssignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDServicePrincipalsObjectIdAppRoleAssignmentsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .servicePrincipals(toValue(params2))
          .appRoleAssignments.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/keyCredentials',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .keyCredentials.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDServicePrincipalsObjectIdKeyCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDServicePrincipalsObjectIdKeyCredentialsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .servicePrincipals(toValue(params2))
          .keyCredentials.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchTenantIDServicePrincipalsObjectIdKeyCredentialsMutationKey() {
  return ['{tenantID}', '/{tenantID}/servicePrincipals/{objectId}/keyCredentials', 'PATCH'] as const
}

export function getPatchTenantIDServicePrincipalsObjectIdKeyCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDServicePrincipalsObjectIdKeyCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .keyCredentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenantIDServicePrincipalsObjectIdKeyCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['servicePrincipals']
                >['keyCredentials']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['servicePrincipals']>['keyCredentials']['patch']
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
  const mutationDefaults = getPatchTenantIDServicePrincipalsObjectIdKeyCredentialsMutationOptions<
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

export function getTenantIDServicePrincipalsObjectIdOwnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/owners',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDServicePrincipalsObjectIdOwnersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .owners.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDServicePrincipalsObjectIdOwners<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDServicePrincipalsObjectIdOwnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['owners']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDServicePrincipalsObjectIdOwnersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .servicePrincipals(toValue(params2))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/passwordCredentials',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .passwordCredentials.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDServicePrincipalsObjectIdPasswordCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['servicePrincipals']
                >['passwordCredentials']['get']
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
                  ReturnType<typeof client>['servicePrincipals']
                >['passwordCredentials']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDServicePrincipalsObjectIdPasswordCredentialsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .servicePrincipals(toValue(params2))
          .passwordCredentials.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchTenantIDServicePrincipalsObjectIdPasswordCredentialsMutationKey() {
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipals/{objectId}/passwordCredentials',
    'PATCH',
  ] as const
}

export function getPatchTenantIDServicePrincipalsObjectIdPasswordCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDServicePrincipalsObjectIdPasswordCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipals(toValue(params2))
        .passwordCredentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenantIDServicePrincipalsObjectIdPasswordCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipals']>['passwordCredentials']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['servicePrincipals']
                >['passwordCredentials']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['servicePrincipals']
              >['passwordCredentials']['patch']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client>['servicePrincipals']
              >['passwordCredentials']['patch']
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
    getPatchTenantIDServicePrincipalsObjectIdPasswordCredentialsMutationOptions<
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

export function getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipalsByAppId']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/servicePrincipalsByAppId/{applicationID}/objectId',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipalsByAppId']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .servicePrincipalsByAppId(toValue(params2))
        .objectId.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDServicePrincipalsByAppIdApplicationIDObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['servicePrincipalsByAppId']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>['servicePrincipalsByAppId']>['objectId']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDServicePrincipalsByAppIdApplicationIDObjectIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .servicePrincipalsByAppId(toValue(params2))
          .objectId.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantIDUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{tenantID}', '/{tenantID}/users', toValue(params), keyArgs] as const
}

export function getTenantIDUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: Parameters<ReturnType<typeof client>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantIDUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).users.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTenantIDUsersMutationKey() {
  return ['{tenantID}', '/{tenantID}/users', 'POST'] as const
}

export function getPostTenantIDUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['users']['post']>[0]
      options: Parameters<ReturnType<typeof client>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDUsers<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['users']['post']>[0]
            options: Parameters<ReturnType<typeof client>['users']['post']>[1]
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
  const mutationDefaults = getPostTenantIDUsersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTenantIDUsersObjectIdGetMemberGroupsMutationKey() {
  return ['{tenantID}', '/{tenantID}/users/{objectId}/getMemberGroups', 'POST'] as const
}

export function getPostTenantIDUsersObjectIdGetMemberGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTenantIDUsersObjectIdGetMemberGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .getMemberGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTenantIDUsersObjectIdGetMemberGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['users']>['getMemberGroups']['post']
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
  const mutationDefaults = getPostTenantIDUsersObjectIdGetMemberGroupsMutationOptions<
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

export function getTenantIDUsersUpnOrObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{tenantID}',
    '/{tenantID}/users/{upnOrObjectId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTenantIDUsersUpnOrObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantIDUsersUpnOrObjectIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantIDUsersUpnOrObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantIDUsersUpnOrObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTenantIDUsersUpnOrObjectIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTenantIDUsersUpnOrObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/users/{upnOrObjectId}', 'DELETE'] as const
}

export function getDeleteTenantIDUsersUpnOrObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTenantIDUsersUpnOrObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTenantIDUsersUpnOrObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>['users']>['delete']>[1]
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
  const mutationDefaults = getDeleteTenantIDUsersUpnOrObjectIdMutationOptions<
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

export function getPatchTenantIDUsersUpnOrObjectIdMutationKey() {
  return ['{tenantID}', '/{tenantID}/users/{upnOrObjectId}', 'PATCH'] as const
}

export function getPatchTenantIDUsersUpnOrObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['users']>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>['users']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTenantIDUsersUpnOrObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .users(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTenantIDUsersUpnOrObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['users']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>['users']>['patch']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>['users']>['patch']>[1]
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
  const mutationDefaults = getPatchTenantIDUsersUpnOrObjectIdMutationOptions<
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
