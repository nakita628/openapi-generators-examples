import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRestKey() {
  return ['rest'] as const
}

export function getGetRestServicedeskapiAssetsWorkspaceKey(
  options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/assets/workspace', keyArgs] as const
}

export function useGetRestServicedeskapiAssetsWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiAssetsWorkspaceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.assets.workspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiAssetsWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.assets.workspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiAssetsWorkspaceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.assets.workspace.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.assets.workspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiCustomerKey() {
  return ['rest', '/rest/servicedeskapi/customer', 'POST'] as const
}

export function usePostRestServicedeskapiCustomer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.customer.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.customer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rest.servicedeskapi.customer.post>[0]
      options?: Parameters<typeof client.rest.servicedeskapi.customer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.customer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rest.servicedeskapi.customer.post>[0]
        options?: Parameters<typeof client.rest.servicedeskapi.customer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rest.servicedeskapi.customer.post>[0]
            options?: Parameters<typeof client.rest.servicedeskapi.customer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi.customer.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestServicedeskapiCustomerSkipPermissionCheckKey() {
  return ['rest', '/rest/servicedeskapi/customer/skip-permission-check', 'POST'] as const
}

export function usePostRestServicedeskapiCustomerSkipPermissionCheck<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
      >[0]
      options?: Parameters<
        (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiCustomerSkipPermissionCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
        >[0]
        options?: Parameters<
          (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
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
              (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
            >[0]
            options?: Parameters<
              (typeof client.rest.servicedeskapi.customer)['skip-permission-check']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi.customer[
          'skip-permission-check'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessKey() {
  return [
    'rest',
    '/rest/servicedeskapi/customer/user/{accountId}/revoke-portal-only-access',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.customer.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.rest.servicedeskapi.customer.user
              >['revoke-portal-only-access']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.customer.user
              >['revoke-portal-only-access']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi.customer
          .user(params)
          ['revoke-portal-only-access'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiInfoKey() {
  return ['rest', '/rest/servicedeskapi/info'] as const
}

export function useGetRestServicedeskapiInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiInfoKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiInsightWorkspaceKey(
  options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/insight/workspace', keyArgs] as const
}

export function useGetRestServicedeskapiInsightWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiInsightWorkspaceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.rest.servicedeskapi.insight.workspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiInsightWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.insight.workspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiInsightWorkspaceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.insight.workspace.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.rest.servicedeskapi.insight.workspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiKnowledgebaseArticleKey(
  options: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/knowledgebase/article', keyArgs] as const
}

export function useGetRestServicedeskapiKnowledgebaseArticle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiKnowledgebaseArticleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.rest.servicedeskapi.knowledgebase.article.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiKnowledgebaseArticle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiKnowledgebaseArticleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.rest.servicedeskapi.knowledgebase.article.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiKnowledgebaseArticleViewPageIdKey(
  params: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0],
) {
  return ['rest', '/rest/servicedeskapi/knowledgebase/article/view/{pageId}', params] as const
}

export function useGetRestServicedeskapiKnowledgebaseArticleViewPageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiKnowledgebaseArticleViewPageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.knowledgebase.article
          .view(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiKnowledgebaseArticleViewPageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.knowledgebase.article.view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiKnowledgebaseArticleViewPageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.knowledgebase.article.view>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.knowledgebase.article
          .view(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiOrganizationKey(
  options?: Parameters<typeof client.rest.servicedeskapi.organization.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/organization', keyArgs] as const
}

export function useGetRestServicedeskapiOrganization<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.organization.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiOrganization<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.organization.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiOrganizationKey() {
  return ['rest', '/rest/servicedeskapi/organization', 'POST'] as const
}

export function usePostRestServicedeskapiOrganization<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rest.servicedeskapi.organization.post>[0]
      options?: Parameters<typeof client.rest.servicedeskapi.organization.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.organization.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rest.servicedeskapi.organization.post>[0]
        options?: Parameters<typeof client.rest.servicedeskapi.organization.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rest.servicedeskapi.organization.post>[0]
            options?: Parameters<typeof client.rest.servicedeskapi.organization.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi.organization.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiOrganizationOrganizationIdKey(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
) {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}', params] as const
}

export function useGetRestServicedeskapiOrganizationOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiOrganizationOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiOrganizationOrganizationIdKey() {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}', 'DELETE'] as const
}

export function useDeleteRestServicedeskapiOrganizationOrganizationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestServicedeskapiOrganizationOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['delete']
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
              ReturnType<typeof client.rest.servicedeskapi.organization>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiOrganizationOrganizationIdPropertyKey(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
) {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}/property', params] as const
}

export function useGetRestServicedeskapiOrganizationOrganizationIdProperty<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationOrganizationIdPropertyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .property.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiOrganizationOrganizationIdProperty<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationOrganizationIdPropertyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .property.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyKey(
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

export function useGetRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .property(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKey<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .property(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyKey() {
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>['put']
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
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .property(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyKey() {
  return [
    'rest',
    '/rest/servicedeskapi/organization/{organizationId}/property/{propertyKey}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.organization>['property']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.organization>['property']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .property(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiOrganizationOrganizationIdUserKey(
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

export function useGetRestServicedeskapiOrganizationOrganizationIdUser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationOrganizationIdUserKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiOrganizationOrganizationIdUser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiOrganizationOrganizationIdUserKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiOrganizationOrganizationIdUserKey() {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}/user', 'POST'] as const
}

export function usePostRestServicedeskapiOrganizationOrganizationIdUser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiOrganizationOrganizationIdUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['user']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiOrganizationOrganizationIdUserKey() {
  return ['rest', '/rest/servicedeskapi/organization/{organizationId}/user', 'DELETE'] as const
}

export function useDeleteRestServicedeskapiOrganizationOrganizationIdUser<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.organization>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestServicedeskapiOrganizationOrganizationIdUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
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
              ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.organization>['user']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .organization(params)
          .user.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestKey(
  options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request', keyArgs] as const
}

export function useGetRestServicedeskapiRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.request.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.request.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.request.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.request.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiRequestKey() {
  return ['rest', '/rest/servicedeskapi/request', 'POST'] as const
}

export function usePostRestServicedeskapiRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.request.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rest.servicedeskapi.request.post>[0]
      options?: Parameters<typeof client.rest.servicedeskapi.request.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.request.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rest.servicedeskapi.request.post>[0]
        options?: Parameters<typeof client.rest.servicedeskapi.request.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rest.servicedeskapi.request.post>[0]
            options?: Parameters<typeof client.rest.servicedeskapi.request.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi.request.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestServicedeskapiRequestValidateKey() {
  return ['rest', '/rest/servicedeskapi/request/validate', 'POST'] as const
}

export function usePostRestServicedeskapiRequestValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.request.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.request.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[0]
      options?: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiRequestValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.request.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[0]
        options?: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[0]
            options?: Parameters<typeof client.rest.servicedeskapi.request.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi.request.validate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}', params, keyArgs] as const
}

export function useGetRestServicedeskapiRequestIssueIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.request(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.request(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyApprovalKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/approval', params, keyArgs] as const
}

export function useGetRestServicedeskapiRequestIssueIdOrKeyApproval<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyApprovalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .approval.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyApproval<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyApprovalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .approval.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .approval(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .approval(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdKey() {
  return [
    'rest',
    '/rest/servicedeskapi/request/{issueIdOrKey}/approval/{approvalId}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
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
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['approval']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .approval(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeyAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .attachment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .attachment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyAttachmentKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/attachment', 'POST'] as const
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiRequestIssueIdOrKeyAttachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['attachment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .attachment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .attachment(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['attachment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .attachment(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
      >['thumbnail']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailKey(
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
              ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
            >['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .attachment(params2)
          .thumbnail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnail<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
      >['thumbnail']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailKey(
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
              ReturnType<typeof client.rest.servicedeskapi.request>['attachment']
            >['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .attachment(params2)
          .thumbnail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyCommentKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/comment', params, keyArgs] as const
}

export function useGetRestServicedeskapiRequestIssueIdOrKeyComment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyCommentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .comment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyComment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyCommentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .comment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyCommentKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/comment', 'POST'] as const
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyComment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiRequestIssueIdOrKeyCommentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['comment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .comment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdKey(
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
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .comment(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdKey(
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
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['comment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .comment(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.request>['comment']
      >['attachment']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentKey(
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
              ReturnType<typeof client.rest.servicedeskapi.request>['comment']
            >['attachment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .comment(params2)
          .attachment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachment<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.request>['comment']
      >['attachment']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentKey(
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
              ReturnType<typeof client.rest.servicedeskapi.request>['comment']
            >['attachment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .comment(params2)
          .attachment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyNotificationKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
) {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/notification', params] as const
}

export function useGetRestServicedeskapiRequestIssueIdOrKeyNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyNotificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .notification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyNotificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .notification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestServicedeskapiRequestIssueIdOrKeyNotificationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/notification', 'PUT'] as const
}

export function usePutRestServicedeskapiRequestIssueIdOrKeyNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRestServicedeskapiRequestIssueIdOrKeyNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['notification']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .notification.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiRequestIssueIdOrKeyNotificationKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/notification', 'DELETE'] as const
}

export function useDeleteRestServicedeskapiRequestIssueIdOrKeyNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestServicedeskapiRequestIssueIdOrKeyNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['notification']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .notification.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyParticipantKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeyParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyParticipantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .participant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyParticipantKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .participant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyParticipantKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/participant', 'POST'] as const
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiRequestIssueIdOrKeyParticipantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['participant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .participant.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiRequestIssueIdOrKeyParticipantKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/participant', 'DELETE'] as const
}

export function useDeleteRestServicedeskapiRequestIssueIdOrKeyParticipant<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestServicedeskapiRequestIssueIdOrKeyParticipantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['participant']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .participant.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeySlaKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/sla', params, keyArgs] as const
}

export function useGetRestServicedeskapiRequestIssueIdOrKeySla<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeySlaKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .sla.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeySla<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeySlaKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .sla.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .sla(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['sla']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .sla(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyStatusKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/status', params, keyArgs] as const
}

export function useGetRestServicedeskapiRequestIssueIdOrKeyStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestIssueIdOrKeyTransitionKey(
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

export function useGetRestServicedeskapiRequestIssueIdOrKeyTransition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyTransitionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .transition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestIssueIdOrKeyTransition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestIssueIdOrKeyTransitionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .transition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiRequestIssueIdOrKeyTransitionKey() {
  return ['rest', '/rest/servicedeskapi/request/{issueIdOrKey}/transition', 'POST'] as const
}

export function usePostRestServicedeskapiRequestIssueIdOrKeyTransition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiRequestIssueIdOrKeyTransitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['transition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .transition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequestRequestIdOrKeyFeedbackKey(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
) {
  return ['rest', '/rest/servicedeskapi/request/{requestIdOrKey}/feedback', params] as const
}

export function useGetRestServicedeskapiRequestRequestIdOrKeyFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestRequestIdOrKeyFeedbackKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .feedback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequestRequestIdOrKeyFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequestRequestIdOrKeyFeedbackKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .feedback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiRequestRequestIdOrKeyFeedbackKey() {
  return ['rest', '/rest/servicedeskapi/request/{requestIdOrKey}/feedback', 'POST'] as const
}

export function usePostRestServicedeskapiRequestRequestIdOrKeyFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiRequestRequestIdOrKeyFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiRequestRequestIdOrKeyFeedbackKey() {
  return ['rest', '/rest/servicedeskapi/request/{requestIdOrKey}/feedback', 'DELETE'] as const
}

export function useDeleteRestServicedeskapiRequestRequestIdOrKeyFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.request>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestServicedeskapiRequestRequestIdOrKeyFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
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
              ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.request>['feedback']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .request(params)
          .feedback.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiRequesttypeKey(
  options?: Parameters<typeof client.rest.servicedeskapi.requesttype.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/requesttype', keyArgs] as const
}

export function useGetRestServicedeskapiRequesttype<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.requesttype.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequesttypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.requesttype.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiRequesttype<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.requesttype.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiRequesttypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.requesttype.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.requesttype.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskKey(
  options?: Parameters<typeof client.rest.servicedeskapi.servicedesk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rest', '/rest/servicedeskapi/servicedesk', keyArgs] as const
}

export function useGetRestServicedeskapiServicedesk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.servicedesk.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.servicedesk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedesk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rest.servicedeskapi.servicedesk.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.rest.servicedeskapi.servicedesk.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi.servicedesk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdKey(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
) {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}', params] as const
}

export function useGetRestServicedeskapiServicedeskServiceDeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/attachTemporaryFile',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['attachTemporaryFile']['post']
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
                typeof client.rest.servicedeskapi.servicedesk
              >['attachTemporaryFile']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['attachTemporaryFile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .attachTemporaryFile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdCustomerKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdCustomerKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .customer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdCustomerKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .customer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerKey() {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer', 'POST'] as const
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiServicedeskServiceDeskIdCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .customer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdCustomerKey() {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer', 'DELETE'] as const
}

export function useDeleteRestServicedeskapiServicedeskServiceDeskIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestServicedeskapiServicedeskServiceDeskIdCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .customer.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerInviteKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer/invite',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiServicedeskServiceDeskIdCustomerInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['customer']['invite']['post']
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
                typeof client.rest.servicedeskapi.servicedesk
              >['customer']['invite']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['customer']['invite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .customer.invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer/skip-permission-check',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.rest.servicedeskapi.servicedesk
              >['customer']['skip-permission-check']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['customer']['skip-permission-check']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .customer['skip-permission-check'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleKey(
            params,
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
              typeof client.rest.servicedeskapi.servicedesk
            >['knowledgebase']['article']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .knowledgebase.article.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticle<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['knowledgebase']['article']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleKey(
            params,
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
              typeof client.rest.servicedeskapi.servicedesk
            >['knowledgebase']['article']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .knowledgebase.article.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdOrganizationKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdOrganizationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdOrganizationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdOrganizationKey() {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization', 'POST'] as const
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiServicedeskServiceDeskIdOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .organization.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdOrganizationKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/organization',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRestServicedeskapiServicedeskServiceDeskIdOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['organization']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .organization.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdQueueKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdQueueKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .queue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdQueueKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .queue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdKey(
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
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .queue(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdKey(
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
            ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .queue(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['issue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueKey(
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']
            >['issue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .queue(params2)
          .issue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssue<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']>['issue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueKey(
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['queue']
            >['issue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .queue(params2)
          .issue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdRequesttype<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdRequesttype<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypeKey() {
  return ['rest', '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype', 'POST'] as const
}

export function usePostRestServicedeskapiServicedeskServiceDeskIdRequesttype<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/permissions/check',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.rest.servicedeskapi.servicedesk
              >['requesttype']['permissions']['check']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.rest.servicedeskapi.servicedesk
              >['requesttype']['permissions']['check']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype.permissions.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdKey(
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdKey(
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['field']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldKey(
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
            >['field']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .field.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdField<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['field']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldKey(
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
            >['field']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .field.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyKey(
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
            >['property']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .property.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdProperty<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
      >['property']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyKey(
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
              ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
            >['property']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .property.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['property']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyKey(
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
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
              >['property']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .property(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKey<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
        >['property']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyKey(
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
                ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']
              >['property']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .property(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .property(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyKey() {
  return [
    'rest',
    '/rest/servicedeskapi/servicedesk/{serviceDeskId}/requesttype/{requestTypeId}/property/{propertyKey}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.rest.servicedeskapi.servicedesk>[0],
  params2: Parameters<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttype']>['property']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttype(params2)
          .property(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupKey(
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

export function useGetRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttypegroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRestServicedeskapiServicedeskServiceDeskIdRequesttypegroup<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.rest.servicedeskapi.servicedesk>['requesttypegroup']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rest.servicedeskapi
          .servicedesk(params)
          .requesttypegroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
