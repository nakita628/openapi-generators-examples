import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getActionKey() {
  return ['action'] as const
}

export function getActionOrganizationActivityListQueryKey(
  options?: Parameters<typeof client.action.organization_activity_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_activity_list', keyArgs] as const
}

export function getActionOrganizationActivityListQueryOptions(
  options?: Parameters<typeof client.action.organization_activity_list.get>[0],
) {
  return {
    queryKey: getActionOrganizationActivityListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_activity_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationActivityList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_activity_list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationActivityListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_activity_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationActivityListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_activity_list.get({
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

export function getActionOrganizationActivityListHtmlQueryKey(
  options?: Parameters<typeof client.action.organization_activity_list_html.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_activity_list_html', keyArgs] as const
}

export function getActionOrganizationActivityListHtmlQueryOptions(
  options?: Parameters<typeof client.action.organization_activity_list_html.get>[0],
) {
  return {
    queryKey: getActionOrganizationActivityListHtmlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_activity_list_html.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationActivityListHtml<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationActivityListHtmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_activity_list_html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationActivityListHtmlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_activity_list_html.get({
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

export function getActionOrganizationAutocompleteQueryKey(
  options?: Parameters<typeof client.action.organization_autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_autocomplete', keyArgs] as const
}

export function getActionOrganizationAutocompleteQueryOptions(
  options?: Parameters<typeof client.action.organization_autocomplete.get>[0],
) {
  return {
    queryKey: getActionOrganizationAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_autocomplete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationAutocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_autocomplete.get({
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

export function getActionOrganizationFollowerCountQueryKey(
  options?: Parameters<typeof client.action.organization_follower_count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_follower_count', keyArgs] as const
}

export function getActionOrganizationFollowerCountQueryOptions(
  options?: Parameters<typeof client.action.organization_follower_count.get>[0],
) {
  return {
    queryKey: getActionOrganizationFollowerCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_follower_count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationFollowerCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_follower_count.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationFollowerCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_follower_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationFollowerCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_follower_count.get({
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

export function getActionOrganizationFollowerListQueryKey(
  options?: Parameters<typeof client.action.organization_follower_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_follower_list', keyArgs] as const
}

export function getActionOrganizationFollowerListQueryOptions(
  options?: Parameters<typeof client.action.organization_follower_list.get>[0],
) {
  return {
    queryKey: getActionOrganizationFollowerListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_follower_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationFollowerList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_follower_list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationFollowerListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_follower_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationFollowerListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_follower_list.get({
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

export function getActionOrganizationListQueryKey(
  options?: Parameters<typeof client.action.organization_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_list', keyArgs] as const
}

export function getActionOrganizationListQueryOptions(
  options?: Parameters<typeof client.action.organization_list.get>[0],
) {
  return {
    queryKey: getActionOrganizationListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.organization_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_list.get({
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

export function getActionOrganizationListForUserQueryKey(
  options?: Parameters<typeof client.action.organization_list_for_user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_list_for_user', keyArgs] as const
}

export function getActionOrganizationListForUserQueryOptions(
  options?: Parameters<typeof client.action.organization_list_for_user.get>[0],
) {
  return {
    queryKey: getActionOrganizationListForUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_list_for_user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationListForUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationListForUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_list_for_user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationListForUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_list_for_user.get({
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

export function getActionOrganizationRevisionListQueryKey(
  options?: Parameters<typeof client.action.organization_revision_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_revision_list', keyArgs] as const
}

export function getActionOrganizationRevisionListQueryOptions(
  options?: Parameters<typeof client.action.organization_revision_list.get>[0],
) {
  return {
    queryKey: getActionOrganizationRevisionListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_revision_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationRevisionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_revision_list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationRevisionListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_revision_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationRevisionListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_revision_list.get({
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

export function getActionOrganizationShowQueryKey(
  options?: Parameters<typeof client.action.organization_show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_show', keyArgs] as const
}

export function getActionOrganizationShowQueryOptions(
  options?: Parameters<typeof client.action.organization_show.get>[0],
) {
  return {
    queryKey: getActionOrganizationShowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.organization_show.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionOrganizationShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.organization_show.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.organization_show.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionOrganizationShowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionOrganizationShowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.organization_show.get({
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

export function getActionPackageActivityListQueryKey(
  options?: Parameters<typeof client.action.package_activity_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_activity_list', keyArgs] as const
}

export function getActionPackageActivityListQueryOptions(
  options?: Parameters<typeof client.action.package_activity_list.get>[0],
) {
  return {
    queryKey: getActionPackageActivityListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.package_activity_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPackageActivityList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_activity_list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPackageActivityListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_activity_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPackageActivityListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.package_activity_list.get({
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

export function getActionPackageActivityListHtmlQueryKey(
  options?: Parameters<typeof client.action.package_activity_list_html.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_activity_list_html', keyArgs] as const
}

export function getActionPackageActivityListHtmlQueryOptions(
  options?: Parameters<typeof client.action.package_activity_list_html.get>[0],
) {
  return {
    queryKey: getActionPackageActivityListHtmlQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.package_activity_list_html.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPackageActivityListHtml<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPackageActivityListHtmlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_activity_list_html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPackageActivityListHtmlQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.package_activity_list_html.get({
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

export function getActionPackageAutocompleteQueryKey(
  options?: Parameters<typeof client.action.package_autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_autocomplete', keyArgs] as const
}

export function getActionPackageAutocompleteQueryOptions(
  options?: Parameters<typeof client.action.package_autocomplete.get>[0],
) {
  return {
    queryKey: getActionPackageAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.package_autocomplete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPackageAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_autocomplete.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPackageAutocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPackageAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.package_autocomplete.get({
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

export function getActionPackageListQueryKey(
  options?: Parameters<typeof client.action.package_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_list', keyArgs] as const
}

export function getActionPackageListQueryOptions(
  options?: Parameters<typeof client.action.package_list.get>[0],
) {
  return {
    queryKey: getActionPackageListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.package_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPackageList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.package_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPackageListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPackageListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.package_list.get({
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

export function getActionPackageRelationshipsListQueryKey(
  options?: Parameters<typeof client.action.package_relationships_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_relationships_list', keyArgs] as const
}

export function getActionPackageRelationshipsListQueryOptions(
  options?: Parameters<typeof client.action.package_relationships_list.get>[0],
) {
  return {
    queryKey: getActionPackageRelationshipsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.package_relationships_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPackageRelationshipsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_relationships_list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPackageRelationshipsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_relationships_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPackageRelationshipsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.package_relationships_list.get({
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

export function getActionPackageRevisionListQueryKey(
  options?: Parameters<typeof client.action.package_revision_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_revision_list', keyArgs] as const
}

export function getActionPackageRevisionListQueryOptions(
  options?: Parameters<typeof client.action.package_revision_list.get>[0],
) {
  return {
    queryKey: getActionPackageRevisionListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.package_revision_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPackageRevisionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_revision_list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPackageRevisionListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_revision_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPackageRevisionListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.package_revision_list.get({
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

export function getActionPackageSearchQueryKey(
  options?: Parameters<typeof client.action.package_search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_search', keyArgs] as const
}

export function getActionPackageSearchQueryOptions(
  options?: Parameters<typeof client.action.package_search.get>[0],
) {
  return {
    queryKey: getActionPackageSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.package_search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPackageSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.package_search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPackageSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPackageSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.package_search.get({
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

export function getActionPackageShowQueryKey(
  options?: Parameters<typeof client.action.package_show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_show', keyArgs] as const
}

export function getActionPackageShowQueryOptions(
  options?: Parameters<typeof client.action.package_show.get>[0],
) {
  return {
    queryKey: getActionPackageShowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.package_show.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionPackageShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_show.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.package_show.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionPackageShowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionPackageShowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.package_show.get({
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

export function getActionRelatedListQueryKey(
  options?: Parameters<typeof client.action.related_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/related_list', keyArgs] as const
}

export function getActionRelatedListQueryOptions(
  options?: Parameters<typeof client.action.related_list.get>[0],
) {
  return {
    queryKey: getActionRelatedListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.related_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionRelatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.related_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.related_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.related_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.related_list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionRelatedListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.related_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionRelatedListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.related_list.get({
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

export function getActionResourceSearchQueryKey(
  options?: Parameters<typeof client.action.resource_search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/resource_search', keyArgs] as const
}

export function getActionResourceSearchQueryOptions(
  options?: Parameters<typeof client.action.resource_search.get>[0],
) {
  return {
    queryKey: getActionResourceSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.resource_search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionResourceSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.resource_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.resource_search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.resource_search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.resource_search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionResourceSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.resource_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionResourceSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.resource_search.get({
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

export function getActionResourceShowQueryKey(
  options?: Parameters<typeof client.action.resource_show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/resource_show', keyArgs] as const
}

export function getActionResourceShowQueryOptions(
  options?: Parameters<typeof client.action.resource_show.get>[0],
) {
  return {
    queryKey: getActionResourceShowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.resource_show.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionResourceShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.resource_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.resource_show.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.resource_show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.resource_show.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionResourceShowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.resource_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionResourceShowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.resource_show.get({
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

export function getActionStatusShowQueryKey() {
  return ['action', '/action/status_show'] as const
}

export function getActionStatusShowQueryOptions(
  options?: Parameters<typeof client.action.status_show.get>[0],
) {
  return {
    queryKey: getActionStatusShowQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.status_show.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionStatusShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.status_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.status_show.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.status_show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.action.status_show.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getActionStatusShowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.status_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionStatusShowQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.status_show.get({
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

export function getActionTagListQueryKey(
  options?: Parameters<typeof client.action.tag_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/tag_list', keyArgs] as const
}

export function getActionTagListQueryOptions(
  options?: Parameters<typeof client.action.tag_list.get>[0],
) {
  return {
    queryKey: getActionTagListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.action.tag_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActionTagList<
  TData = Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.tag_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
          ReturnType<typeof getActionTagListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.tag_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActionTagListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.action.tag_list.get({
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
