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

export function getRestKey() {
  return ['rest'] as const
}

export function getRestServicedeskapiAssetsWorkspaceQueryKey(
  options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/assets/workspace', keyArgs] as const
}

export function getRestServicedeskapiAssetsWorkspaceQueryOptions(
  options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0],
) {
  return {
    queryKey: getRestServicedeskapiAssetsWorkspaceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.assets.workspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiAssetsWorkspace<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiAssetsWorkspaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestServicedeskapiAssetsWorkspaceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.assets.workspace.get({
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

export function getPostRestServicedeskapiCustomerMutationKey() {
  return ['rest', '/rest/servicedeskapi/customer', 'POST'] as const
}

export function getPostRestServicedeskapiCustomerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.customer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.customer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rest.servicedeskapi.customer.post>[0]
      options?: Parameters<typeof client.rest.servicedeskapi.customer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi.customer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiCustomer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.customer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.customer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rest.servicedeskapi.customer.post>[0]
            options?: Parameters<typeof client.rest.servicedeskapi.customer.post>[1]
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
  const mutationDefaults = getPostRestServicedeskapiCustomerMutationOptions<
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

export function getPostRestServicedeskapiCustomerSkipPermissionCheckMutationKey() {
  return ['rest', '/rest/servicedeskapi/customer/skip-permission-check', 'POST'] as const
}

export function getPostRestServicedeskapiCustomerSkipPermissionCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
      >[0]
      options?: Parameters<
        (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiCustomerSkipPermissionCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi.customer[
        'skip-permission-check'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiCustomerSkipPermissionCheck<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
            >[0]
            options?: Parameters<
              (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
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
  const mutationDefaults = getPostRestServicedeskapiCustomerSkipPermissionCheckMutationOptions<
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

export function getPutRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/customer/user/{accountId}/revoke-portal-only-access',
    'PUT',
  ] as const
}

export function getPutRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.rest.servicedeskapi.customer.user
        >['revoke-portal-only-access']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.customer.user>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.rest.servicedeskapi.customer.user
          >['revoke-portal-only-access']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.rest.servicedeskapi.customer.user
        >['revoke-portal-only-access']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.rest.servicedeskapi.customer.user
        >['revoke-portal-only-access']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi.customer
        .user(toValue(params))
        ['revoke-portal-only-access'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.rest.servicedeskapi.customer.user
        >['revoke-portal-only-access']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.customer.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.rest.servicedeskapi.customer.user
                >['revoke-portal-only-access']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.customer.user
              >['revoke-portal-only-access']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.customer.user
              >['revoke-portal-only-access']['put']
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
    getPutRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessMutationOptions<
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

export function getRestServicedeskapiInfoQueryKey() {
  return ['rest', '/rest/servicedeskapi/info'] as const
}

export function getRestServicedeskapiInfoQueryOptions(
  options?: Parameters<typeof client.rest.servicedeskapi.info.get>[0],
) {
  return {
    queryKey: getRestServicedeskapiInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestServicedeskapiInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.info.get({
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

export function getRestServicedeskapiInsightWorkspaceQueryKey(
  options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/insight/workspace', keyArgs] as const
}

export function getRestServicedeskapiInsightWorkspaceQueryOptions(
  options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0],
) {
  return {
    queryKey: getRestServicedeskapiInsightWorkspaceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.insight.workspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiInsightWorkspace<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiInsightWorkspaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestServicedeskapiInsightWorkspaceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.insight.workspace.get({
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

export function getRestServicedeskapiKnowledgebaseArticleQueryKey(
  options: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/knowledgebase/article', keyArgs] as const
}

export function getRestServicedeskapiKnowledgebaseArticleQueryOptions(
  options: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.get>[0],
) {
  return {
    queryKey: getRestServicedeskapiKnowledgebaseArticleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.knowledgebase.article.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiKnowledgebaseArticle<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiKnowledgebaseArticleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestServicedeskapiKnowledgebaseArticleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.knowledgebase.article.get({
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

export function getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0]
  >,
) {
  return [
    'rest',
    '/rest/servicedeskapi/knowledgebase/article/view/{pageId}',
    toValue(params),
  ] as const
}

export function getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0]
  >,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.knowledgebase.article
        .view(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiKnowledgebaseArticleViewPageId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.knowledgebase.article
          .view(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiOrganizationQueryKey(
  options?: Parameters<typeof client.rest.servicedeskapi.organization.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/organization', keyArgs] as const
}

export function getRestServicedeskapiOrganizationQueryOptions(
  options?: Parameters<typeof client.rest.servicedeskapi.organization.get>[0],
) {
  return {
    queryKey: getRestServicedeskapiOrganizationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.organization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiOrganization<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiOrganizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.organization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestServicedeskapiOrganizationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.organization.get({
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

export function getPostRestServicedeskapiOrganizationMutationKey() {
  return ['rest', '/rest/servicedeskapi/organization', 'POST'] as const
}

export function getPostRestServicedeskapiOrganizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rest.servicedeskapi.organization.post>[0]
      options?: Parameters<typeof client.rest.servicedeskapi.organization.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi.organization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiOrganization<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rest.servicedeskapi.organization.post>[0]
            options?: Parameters<typeof client.rest.servicedeskapi.organization.post>[1]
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
  const mutationDefaults = getPostRestServicedeskapiOrganizationMutationOptions<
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

export function getRestServicedeskapiOrganizationOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
) {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}', toValue(params)] as const
}

export function getRestServicedeskapiOrganizationOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestServicedeskapiOrganizationOrganizationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiOrganizationOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestServicedeskapiOrganizationOrganizationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRestServicedeskapiOrganizationOrganizationIdMutationKey() {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}', 'DELETE'] as const
}

export function getDeleteRestServicedeskapiOrganizationOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestServicedeskapiOrganizationOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiOrganizationOrganizationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['delete']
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
  const mutationDefaults = getDeleteRestServicedeskapiOrganizationOrganizationIdMutationOptions<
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

export function getRestServicedeskapiOrganizationOrganizationIdPropertyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
) {
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/property',
    toValue(params),
  ] as const
}

export function getRestServicedeskapiOrganizationOrganizationIdPropertyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiOrganizationOrganizationIdPropertyQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .property.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiOrganizationOrganizationIdProperty<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdPropertyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiOrganizationOrganizationIdPropertyQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(toValue(params))
          .property.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0]
  >,
) {
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .property(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.organization>['property']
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
                  ReturnType<typeof client.rest.servicedeskapi.organization>['property']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(toValue(params))
          .property(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    'PUT',
  ] as const
}

export function getPutRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .property(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.organization>['property']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']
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
    getPutRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyMutationOptions<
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

export function getDeleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    'DELETE',
  ] as const
}

export function getDeleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.organization>['property']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .property(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.organization>['property']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']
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
    getDeleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyMutationOptions<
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

export function getRestServicedeskapiOrganizationOrganizationIdUserQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/user',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiOrganizationOrganizationIdUserQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiOrganizationOrganizationIdUserQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .user.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiOrganizationOrganizationIdUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiOrganizationOrganizationIdUserQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(toValue(params))
          .user.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiOrganizationOrganizationIdUserMutationKey() {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}/user', 'POST'] as const
}

export function getPostRestServicedeskapiOrganizationOrganizationIdUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiOrganizationOrganizationIdUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiOrganizationOrganizationIdUser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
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
  const mutationDefaults = getPostRestServicedeskapiOrganizationOrganizationIdUserMutationOptions<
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

export function getDeleteRestServicedeskapiOrganizationOrganizationIdUserMutationKey() {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}/user', 'DELETE'] as const
}

export function getDeleteRestServicedeskapiOrganizationOrganizationIdUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestServicedeskapiOrganizationOrganizationIdUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(toValue(params))
        .user.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiOrganizationOrganizationIdUser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.organization>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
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
  const mutationDefaults = getDeleteRestServicedeskapiOrganizationOrganizationIdUserMutationOptions<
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

export function getRestServicedeskapiRequestQueryKey(
  options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request', keyArgs] as const
}

export function getRestServicedeskapiRequestQueryOptions(
  options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0],
) {
  return {
    queryKey: getRestServicedeskapiRequestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.request.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequest<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestServicedeskapiRequestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.request.get({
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

export function getPostRestServicedeskapiRequestMutationKey() {
  return ['rest', '/rest/servicedeskapi/request', 'POST'] as const
}

export function getPostRestServicedeskapiRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.request.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rest.servicedeskapi.request.post>[0]
      options?: Parameters<typeof client.rest.servicedeskapi.request.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.request.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rest.servicedeskapi.request.post>[0]
            options?: Parameters<typeof client.rest.servicedeskapi.request.post>[1]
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
  const mutationDefaults = getPostRestServicedeskapiRequestMutationOptions<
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

export function getPostRestServicedeskapiRequestValidateMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/validate', 'POST'] as const
}

export function getPostRestServicedeskapiRequestValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.request.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[0]
      options?: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiRequestValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi.request.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiRequestValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.request.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[0]
            options?: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[1]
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
  const mutationDefaults = getPostRestServicedeskapiRequestValidateMutationOptions<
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

export function getRestServicedeskapiRequestIssueIdOrKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}', toValue(params), keyArgs] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestServicedeskapiRequestIssueIdOrKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/approval',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .approval.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyApproval<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .approval.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0]
  >,
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/approval/{approvalId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .approval(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .approval(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/approval/{approvalId}',
    'POST',
  ] as const
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .approval(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.request>['approval']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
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
    getPostRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdMutationOptions<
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

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/attachment',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .attachment.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyAttachment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .attachment.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyAttachmentMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/attachment', 'POST'] as const
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiRequestIssueIdOrKeyAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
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
  const mutationDefaults = getPostRestServicedeskapiRequestIssueIdOrKeyAttachmentMutationOptions<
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

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0]
  >,
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/attachment/{attachmentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .attachment(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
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
                  ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .attachment(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0]
  >,
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/attachment/{attachmentId}/thumbnail',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
    >['thumbnail']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .attachment(toValue(params2))
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
        >['thumbnail']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
        >['thumbnail']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
                >['thumbnail']['get']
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
                  ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
                >['thumbnail']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
      >['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .attachment(toValue(params2))
          .thumbnail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/comment',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .comment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyComment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .comment.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyCommentMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/comment', 'POST'] as const
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyCommentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiRequestIssueIdOrKeyCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .comment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyComment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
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
  const mutationDefaults = getPostRestServicedeskapiRequestIssueIdOrKeyCommentMutationOptions<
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

export function getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/comment/{commentId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .comment(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyCommentCommentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .comment(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.request>['comment']
    >['attachment']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/comment/{commentId}/attachment',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.request>['comment']
    >['attachment']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .comment(toValue(params2))
        .attachment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.request>['comment']
        >['attachment']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.request>['comment']
        >['attachment']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.request>['comment']
                >['attachment']['get']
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
                  ReturnType<typeof client.rest.servicedeskapi.request>['comment']
                >['attachment']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.request>['comment']
      >['attachment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .comment(toValue(params2))
          .attachment.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/notification',
    toValue(params),
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .notification.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyNotification<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .notification.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRestServicedeskapiRequestIssueIdOrKeyNotificationMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/notification', 'PUT'] as const
}

export function getPutRestServicedeskapiRequestIssueIdOrKeyNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRestServicedeskapiRequestIssueIdOrKeyNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .notification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestServicedeskapiRequestIssueIdOrKeyNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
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
  const mutationDefaults = getPutRestServicedeskapiRequestIssueIdOrKeyNotificationMutationOptions<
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

export function getDeleteRestServicedeskapiRequestIssueIdOrKeyNotificationMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/notification', 'DELETE'] as const
}

export function getDeleteRestServicedeskapiRequestIssueIdOrKeyNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestServicedeskapiRequestIssueIdOrKeyNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .notification.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiRequestIssueIdOrKeyNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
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
    getDeleteRestServicedeskapiRequestIssueIdOrKeyNotificationMutationOptions<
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

export function getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/participant',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .participant.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyParticipant<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .participant.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyParticipantMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/participant', 'POST'] as const
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyParticipantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiRequestIssueIdOrKeyParticipantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .participant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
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
  const mutationDefaults = getPostRestServicedeskapiRequestIssueIdOrKeyParticipantMutationOptions<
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

export function getDeleteRestServicedeskapiRequestIssueIdOrKeyParticipantMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/participant', 'DELETE'] as const
}

export function getDeleteRestServicedeskapiRequestIssueIdOrKeyParticipantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestServicedeskapiRequestIssueIdOrKeyParticipantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .participant.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiRequestIssueIdOrKeyParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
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
  const mutationDefaults = getDeleteRestServicedeskapiRequestIssueIdOrKeyParticipantMutationOptions<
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

export function getRestServicedeskapiRequestIssueIdOrKeySlaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/sla',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeySlaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestServicedeskapiRequestIssueIdOrKeySlaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .sla.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeySla<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeySlaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeySlaQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .sla.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>[0]
  >,
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/sla/{slaMetricId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .sla(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .sla(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/status',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/transition',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .transition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestIssueIdOrKeyTransition<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .transition.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyTransitionMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/transition', 'POST'] as const
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyTransitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiRequestIssueIdOrKeyTransitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .transition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyTransition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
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
  const mutationDefaults = getPostRestServicedeskapiRequestIssueIdOrKeyTransitionMutationOptions<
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

export function getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{requestIdOrKey}/feedback',
    toValue(params),
  ] as const
}

export function getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>[0],
) {
  return {
    queryKey: computed(() => getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .feedback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequestRequestIdOrKeyFeedback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(toValue(params))
          .feedback.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiRequestRequestIdOrKeyFeedbackMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{requestIdOrKey}/feedback', 'POST'] as const
}

export function getPostRestServicedeskapiRequestRequestIdOrKeyFeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiRequestRequestIdOrKeyFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiRequestRequestIdOrKeyFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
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
  const mutationDefaults = getPostRestServicedeskapiRequestRequestIdOrKeyFeedbackMutationOptions<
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

export function getDeleteRestServicedeskapiRequestRequestIdOrKeyFeedbackMutationKey() {
  return ['rest', '/rest/servicedeskapi/request/{requestIdOrKey}/feedback', 'DELETE'] as const
}

export function getDeleteRestServicedeskapiRequestRequestIdOrKeyFeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestServicedeskapiRequestRequestIdOrKeyFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(toValue(params))
        .feedback.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiRequestRequestIdOrKeyFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.request>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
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
  const mutationDefaults = getDeleteRestServicedeskapiRequestRequestIdOrKeyFeedbackMutationOptions<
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

export function getRestServicedeskapiRequesttypeQueryKey(
  options?: Parameters<typeof client.rest.servicedeskapi.requesttype.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/requesttype', keyArgs] as const
}

export function getRestServicedeskapiRequesttypeQueryOptions(
  options?: Parameters<typeof client.rest.servicedeskapi.requesttype.get>[0],
) {
  return {
    queryKey: getRestServicedeskapiRequesttypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.requesttype.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiRequesttype<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiRequesttypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.requesttype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestServicedeskapiRequesttypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.requesttype.get({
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

export function getRestServicedeskapiServicedeskQueryKey(
  options?: Parameters<typeof client.rest.servicedeskapi.servicedesk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/servicedesk', keyArgs] as const
}

export function getRestServicedeskapiServicedeskQueryOptions(
  options?: Parameters<typeof client.rest.servicedeskapi.servicedesk.get>[0],
) {
  return {
    queryKey: getRestServicedeskapiServicedeskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi.servicedesk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedesk<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.servicedesk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRestServicedeskapiServicedeskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi.servicedesk.get({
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

export function getRestServicedeskapiServicedeskServiceDeskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
) {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}', toValue(params)] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>[0],
) {
  return {
    queryKey: computed(() => getRestServicedeskapiServicedeskServiceDeskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRestServicedeskapiServicedeskServiceDeskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/attachTemporaryFile',
    'POST',
  ] as const
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .attachTemporaryFile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFile<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.rest.servicedeskapi.servicedesk
                >['attachTemporaryFile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['attachTemporaryFile']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['attachTemporaryFile']['post']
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
    getPostRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileMutationOptions<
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

export function getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .customer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdCustomer<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .customer.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerMutationKey() {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer', 'POST'] as const
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiServicedeskServiceDeskIdCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .customer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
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
  const mutationDefaults = getPostRestServicedeskapiServicedeskServiceDeskIdCustomerMutationOptions<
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

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdCustomerMutationKey() {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer', 'DELETE'] as const
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestServicedeskapiServicedeskServiceDeskIdCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .customer.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiServicedeskServiceDeskIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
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
    getDeleteRestServicedeskapiServicedeskServiceDeskIdCustomerMutationOptions<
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

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerInviteMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer/invite',
    'POST',
  ] as const
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerInviteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiServicedeskServiceDeskIdCustomerInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .customer.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdCustomerInvite<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.rest.servicedeskapi.servicedesk
                >['customer']['invite']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['customer']['invite']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['customer']['invite']['post']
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
    getPostRestServicedeskapiServicedeskServiceDeskIdCustomerInviteMutationOptions<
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

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer/skip-permission-check',
    'POST',
  ] as const
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.rest.servicedeskapi.servicedesk
        >['customer']['skip-permission-check']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.rest.servicedeskapi.servicedesk
          >['customer']['skip-permission-check']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.rest.servicedeskapi.servicedesk
        >['customer']['skip-permission-check']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.rest.servicedeskapi.servicedesk
        >['customer']['skip-permission-check']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .customer['skip-permission-check'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.rest.servicedeskapi.servicedesk
        >['customer']['skip-permission-check']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.rest.servicedeskapi.servicedesk
                >['customer']['skip-permission-check']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['customer']['skip-permission-check']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['customer']['skip-permission-check']['post']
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
    getPostRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckMutationOptions<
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

export function getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/knowledgebase/article',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .knowledgebase.article.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.rest.servicedeskapi.servicedesk
                >['knowledgebase']['article']['get']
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
                  typeof client.rest.servicedeskapi.servicedesk
                >['knowledgebase']['article']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .knowledgebase.article.get({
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

export function getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .organization.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdOrganization<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .organization.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdOrganizationMutationKey() {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization', 'POST'] as const
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiServicedeskServiceDeskIdOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .organization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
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
    getPostRestServicedeskapiServicedeskServiceDeskIdOrganizationMutationOptions<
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

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdOrganizationMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization',
    'DELETE',
  ] as const
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRestServicedeskapiServicedeskServiceDeskIdOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .organization.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiServicedeskServiceDeskIdOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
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
    getDeleteRestServicedeskapiServicedeskServiceDeskIdOrganizationMutationOptions<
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

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdQueueQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .queue.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdQueueQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .queue.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue/{queueId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .queue(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdQueueQueueId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']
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
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .queue(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['issue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue/{queueId}/issue',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['issue']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .queue(toValue(params2))
        .issue.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']
        >['issue']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']
        >['issue']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']
                >['issue']['get']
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
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']
                >['issue']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['issue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .queue(toValue(params2))
          .issue.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdRequesttype<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .requesttype.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypeMutationKey() {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype', 'POST'] as const
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdRequesttype<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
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
    getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypeMutationOptions<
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

export function getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/permissions/check',
    'POST',
  ] as const
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.rest.servicedeskapi.servicedesk
        >['requesttype']['permissions']['check']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.rest.servicedeskapi.servicedesk
          >['requesttype']['permissions']['check']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.rest.servicedeskapi.servicedesk
        >['requesttype']['permissions']['check']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.rest.servicedeskapi.servicedesk
        >['requesttype']['permissions']['check']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype.permissions.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.rest.servicedeskapi.servicedesk
        >['requesttype']['permissions']['check']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.rest.servicedeskapi.servicedesk
                >['requesttype']['permissions']['check']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['requesttype']['permissions']['check']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['requesttype']['permissions']['check']['post']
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
    getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckMutationOptions<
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

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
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
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .requesttype(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}',
    'DELETE',
  ] as const
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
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
    getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdMutationOptions<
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

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
    >['field']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/field',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
    >['field']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype(toValue(params2))
        .field.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['field']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['field']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['field']['get']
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
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['field']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['field']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .requesttype(toValue(params2))
          .field.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
) {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
    >['property']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype(toValue(params2))
        .property.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['property']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['property']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['property']['get']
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
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['property']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .requesttype(toValue(params2))
          .property.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
    >[0]
  >,
) {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype(toValue(params2))
        .property(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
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
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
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
                    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                  >['property']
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
                    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                  >['property']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['property']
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
        getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .requesttype(toValue(params2))
          .property(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
    'PUT',
  ] as const
}

export function getPutRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
            >['property']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype(toValue(params2))
        .property(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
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
                    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                  >['property']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['property']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['property']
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
    getPutRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyMutationOptions<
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

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyMutationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
    'DELETE',
  ] as const
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
            >['property']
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
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttype(toValue(params2))
        .property(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
          >['property']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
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
                    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                  >['property']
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
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['property']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
                >['property']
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
    getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyMutationOptions<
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

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttypegroup',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(toValue(params))
        .requesttypegroup.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(toValue(params))
          .requesttypegroup.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
