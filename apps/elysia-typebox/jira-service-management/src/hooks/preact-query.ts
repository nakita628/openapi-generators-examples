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

export function getRestKey() {
  return ['rest'] as const
}

export function getRestServicedeskapiAssetsWorkspaceQueryKey(
  options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/assets/workspace', keyArgs] as const
}

export function getRestServicedeskapiAssetsWorkspaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiAssetsWorkspaceQueryKey>
  >({
    queryKey: getRestServicedeskapiAssetsWorkspaceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.assets.workspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiAssetsWorkspaceQueryKey>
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
      ...getRestServicedeskapiAssetsWorkspaceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiAssetsWorkspace<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiAssetsWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiAssetsWorkspaceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.customer.user>[0]) {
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
        .user(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.customer.user>[0],
  options?: {
    mutation?: Omit<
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

export function getRestServicedeskapiInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>['error'], null>,
>(options?: Parameters<typeof client.rest.servicedeskapi.info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiInfoQueryKey>
  >({
    queryKey: getRestServicedeskapiInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestServicedeskapiInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestServicedeskapiInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRestServicedeskapiInsightWorkspaceQueryKey(
  options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/insight/workspace', keyArgs] as const
}

export function getRestServicedeskapiInsightWorkspaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiInsightWorkspaceQueryKey>
  >({
    queryKey: getRestServicedeskapiInsightWorkspaceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.insight.workspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiInsightWorkspaceQueryKey>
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
      ...getRestServicedeskapiInsightWorkspaceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiInsightWorkspace<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiInsightWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiInsightWorkspaceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getRestServicedeskapiKnowledgebaseArticleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiKnowledgebaseArticleQueryKey>
  >({
    queryKey: getRestServicedeskapiKnowledgebaseArticleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.knowledgebase.article.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiKnowledgebaseArticleQueryKey>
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
      ...getRestServicedeskapiKnowledgebaseArticleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiKnowledgebaseArticle<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiKnowledgebaseArticleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiKnowledgebaseArticleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0],
) {
  return ['rest', '/rest/servicedeskapi/knowledgebase/article/view/{pageId}', params] as const
}

export function getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey>
  >({
    queryKey: getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.knowledgebase.article
        .view(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey>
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
      ...getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiKnowledgebaseArticleViewPageId<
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
  params: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiKnowledgebaseArticleViewPageIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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

export function getRestServicedeskapiOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.rest.servicedeskapi.organization.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiOrganizationQueryKey>
  >({
    queryKey: getRestServicedeskapiOrganizationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.organization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiOrganizationQueryKey>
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
      ...getRestServicedeskapiOrganizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiOrganization<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.organization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiOrganizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
) {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}', params] as const
}

export function getRestServicedeskapiOrganizationOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdQueryKey>
  >({
    queryKey: getRestServicedeskapiOrganizationOrganizationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdQueryKey>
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
      ...getRestServicedeskapiOrganizationOrganizationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiOrganizationOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiOrganizationOrganizationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.organization>[0]) {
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
        .organization(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.rest.servicedeskapi.organization>['delete']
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
) {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}/property', params] as const
}

export function getRestServicedeskapiOrganizationOrganizationIdPropertyQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdPropertyQueryKey>
  >({
    queryKey: getRestServicedeskapiOrganizationOrganizationIdPropertyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(params)
        .property.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdPropertyQueryKey>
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
      ...getRestServicedeskapiOrganizationOrganizationIdPropertyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiOrganizationOrganizationIdProperty<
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdPropertyQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiOrganizationOrganizationIdPropertyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
) {
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    params,
    params2,
  ] as const
}

export function getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey>
  >({
    queryKey: getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(params)
        .property(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey
        >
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
      ...getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey<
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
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
        .organization(params)
        .property(params2)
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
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
        .organization(params)
        .property(params2)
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/user',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiOrganizationOrganizationIdUserQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdUserQueryKey>
  >({
    queryKey: getRestServicedeskapiOrganizationOrganizationIdUserQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .organization(params)
        .user.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdUserQueryKey>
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
      ...getRestServicedeskapiOrganizationOrganizationIdUserQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiOrganizationOrganizationIdUser<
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiOrganizationOrganizationIdUserQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiOrganizationOrganizationIdUserQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.organization>[0]) {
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
        .organization(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rest.servicedeskapi.organization>[0]) {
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
        .organization(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getRestServicedeskapiRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.request.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestServicedeskapiRequestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequest<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestServicedeskapiRequestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}', params, keyArgs] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/approval', params, keyArgs] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .approval.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyApproval<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyApprovalQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0],
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/approval/{approvalId}',
    params,
    params2,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .approval(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0],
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
        .request(params)
        .approval(params2)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/attachment',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .attachment.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyAttachment<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyAttachmentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0],
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/attachment/{attachmentId}',
    params,
    params2,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .attachment(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0],
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/attachment/{attachmentId}/thumbnail',
    params,
    params2,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
    >['thumbnail']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey
    >
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .attachment(params2)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey
        >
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
      ...getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/comment', params, keyArgs] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .comment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyCommentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyComment<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyCommentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/comment/{commentId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .comment(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyCommentCommentId<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.request>['comment']
    >['attachment']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .comment(params2)
        .attachment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey
        >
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
      ...getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
) {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/notification', params] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .notification.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyNotification<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyNotificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/participant',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .participant.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyParticipant<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyParticipantQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/sla', params, keyArgs] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeySlaQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeySlaQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeySlaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .sla.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeySlaQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeySlaQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeySla<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeySlaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeySlaQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>[0],
) {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/sla/{slaMetricId}',
    params,
    params2,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .sla(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/status', params, keyArgs] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyStatusQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyStatus<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/transition',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .transition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey>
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
      ...getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestIssueIdOrKeyTransition<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestIssueIdOrKeyTransitionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
) {
  return ['rest', '/rest/servicedeskapi/request/{requestIdOrKey}/feedback', params] as const
}

export function getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryKey>
  >({
    queryKey: getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .request(params)
        .feedback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryKey>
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
      ...getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequestRequestIdOrKeyFeedback<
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequestRequestIdOrKeyFeedbackQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rest.servicedeskapi.request>[0]) {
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
        .request(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getRestServicedeskapiRequesttypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.rest.servicedeskapi.requesttype.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiRequesttypeQueryKey>
  >({
    queryKey: getRestServicedeskapiRequesttypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.requesttype.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequesttypeQueryKey>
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
      ...getRestServicedeskapiRequesttypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiRequesttype<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiRequesttypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.requesttype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiRequesttypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getRestServicedeskapiServicedeskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.rest.servicedeskapi.servicedesk.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiServicedeskQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi.servicedesk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskQueryKey>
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
      ...getRestServicedeskapiServicedeskQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedesk<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rest.servicedeskapi.servicedesk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
) {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}', params] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .customer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdCustomer<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdCustomerQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/knowledgebase/article',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .knowledgebase.article.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .organization.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdOrganization<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdOrganizationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdQueueQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .queue.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdQueue<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue/{queueId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .queue(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdQueueQueueId<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['issue']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/queue/{queueId}/issue',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['issue']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .queue(params2)
        .issue.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .requesttype.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdRequesttype<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0]) {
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
        .servicedesk(params)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .requesttype(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryKey
        >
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
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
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
        .servicedesk(params)
        .requesttype(params2)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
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
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
    >['field']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryKey
    >
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .requesttype(params2)
        .field.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryKey
        >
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
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
) {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property',
    params,
    params2,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
    >['property']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey
    >
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .requesttype(params2)
        .property.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey
        >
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
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
) {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
    params,
    params2,
    params3,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey
    >
  >({
    queryKey:
      getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .requesttype(params2)
        .property(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey
        >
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
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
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
        .servicedesk(params)
        .requesttype(params2)
        .property(params3)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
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
        .servicedesk(params)
        .requesttype(params2)
        .property(params3)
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttypegroup',
    params,
    keyArgs,
  ] as const
}

export function getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryOptions<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: Parameters<
    ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryKey>
  >({
    queryKey: getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rest.servicedeskapi
        .servicedesk(params)
        .requesttypegroup.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryKey>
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
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup<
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
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryKey>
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
  return useSuspenseQuery(
    {
      ...getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
