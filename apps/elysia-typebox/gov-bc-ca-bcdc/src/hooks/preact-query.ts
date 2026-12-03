import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getActionOrganizationActivityListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_activity_list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.organization_activity_list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationActivityListQueryKey>
  >({
    queryKey: getActionOrganizationActivityListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_activity_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationActivityListQueryKey>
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
      ...getActionOrganizationActivityListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionOrganizationActivityList<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationActivityListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_activity_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionOrganizationActivityListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionOrganizationActivityListHtmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.organization_activity_list_html.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationActivityListHtmlQueryKey>
  >({
    queryKey: getActionOrganizationActivityListHtmlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_activity_list_html.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationActivityListHtmlQueryKey>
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
      ...getActionOrganizationActivityListHtmlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionOrganizationActivityListHtml<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationActivityListHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_activity_list_html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionOrganizationActivityListHtmlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionOrganizationAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.organization_autocomplete.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationAutocompleteQueryKey>
  >({
    queryKey: getActionOrganizationAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_autocomplete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationAutocompleteQueryKey>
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
      ...getActionOrganizationAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionOrganizationAutocomplete<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionOrganizationAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionOrganizationFollowerCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_follower_count.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.organization_follower_count.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationFollowerCountQueryKey>
  >({
    queryKey: getActionOrganizationFollowerCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_follower_count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationFollowerCountQueryKey>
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
      ...getActionOrganizationFollowerCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionOrganizationFollowerCount<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationFollowerCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_follower_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionOrganizationFollowerCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionOrganizationFollowerListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_follower_list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.organization_follower_list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationFollowerListQueryKey>
  >({
    queryKey: getActionOrganizationFollowerListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_follower_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationFollowerListQueryKey>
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
      ...getActionOrganizationFollowerListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionOrganizationFollowerList<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationFollowerListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_follower_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionOrganizationFollowerListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionOrganizationListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.organization_list.get>>['error'], null>,
>(options?: Parameters<typeof client.action.organization_list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationListQueryKey>
  >({
    queryKey: getActionOrganizationListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionOrganizationListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionOrganizationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.organization_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionOrganizationListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionOrganizationListForUserQueryKey(
  options?: Parameters<typeof client.action.organization_list_for_user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/organization_list_for_user', keyArgs] as const
}

export function getActionOrganizationListForUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.organization_list_for_user.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationListForUserQueryKey>
  >({
    queryKey: getActionOrganizationListForUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_list_for_user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationListForUserQueryKey>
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
      ...getActionOrganizationListForUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionOrganizationListForUser<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationListForUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_list_for_user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionOrganizationListForUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionOrganizationRevisionListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_revision_list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.organization_revision_list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationRevisionListQueryKey>
  >({
    queryKey: getActionOrganizationRevisionListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_revision_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationRevisionListQueryKey>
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
      ...getActionOrganizationRevisionListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionOrganizationRevisionList<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationRevisionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_revision_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionOrganizationRevisionListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionOrganizationShowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.organization_show.get>>['error'], null>,
>(options?: Parameters<typeof client.action.organization_show.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.organization_show.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionOrganizationShowQueryKey>
  >({
    queryKey: getActionOrganizationShowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.organization_show.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionOrganizationShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionOrganizationShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.organization_show.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.organization_show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionOrganizationShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionOrganizationShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionPackageActivityListQueryKey(
  options?: Parameters<typeof client.action.package_activity_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_activity_list', keyArgs] as const
}

export function getActionPackageActivityListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_activity_list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.package_activity_list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPackageActivityListQueryKey>
  >({
    queryKey: getActionPackageActivityListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.package_activity_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageActivityListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_activity_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionPackageActivityListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPackageActivityList<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageActivityListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_activity_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionPackageActivityListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionPackageActivityListHtmlQueryKey(
  options?: Parameters<typeof client.action.package_activity_list_html.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_activity_list_html', keyArgs] as const
}

export function getActionPackageActivityListHtmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.package_activity_list_html.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPackageActivityListHtmlQueryKey>
  >({
    queryKey: getActionPackageActivityListHtmlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.package_activity_list_html.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageActivityListHtmlQueryKey>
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
      ...getActionPackageActivityListHtmlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionPackageActivityListHtml<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageActivityListHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_activity_list_html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionPackageActivityListHtmlQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionPackageAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_autocomplete.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.package_autocomplete.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPackageAutocompleteQueryKey>
  >({
    queryKey: getActionPackageAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.package_autocomplete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionPackageAutocompleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPackageAutocomplete<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionPackageAutocompleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionPackageListQueryKey(
  options?: Parameters<typeof client.action.package_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_list', keyArgs] as const
}

export function getActionPackageListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_list.get>>['error'], null>,
>(options?: Parameters<typeof client.action.package_list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.action.package_list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionPackageListQueryKey>
  >({
    queryKey: getActionPackageListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.package_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionPackageListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPackageList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionPackageListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionPackageRelationshipsListQueryKey(
  options?: Parameters<typeof client.action.package_relationships_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_relationships_list', keyArgs] as const
}

export function getActionPackageRelationshipsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_relationships_list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.package_relationships_list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPackageRelationshipsListQueryKey>
  >({
    queryKey: getActionPackageRelationshipsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.package_relationships_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageRelationshipsListQueryKey>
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
      ...getActionPackageRelationshipsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionPackageRelationshipsList<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageRelationshipsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_relationships_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionPackageRelationshipsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getActionPackageRevisionListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_revision_list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.action.package_revision_list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPackageRevisionListQueryKey>
  >({
    queryKey: getActionPackageRevisionListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.package_revision_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageRevisionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_revision_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionPackageRevisionListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPackageRevisionList<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageRevisionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_revision_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionPackageRevisionListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionPackageSearchQueryKey(
  options?: Parameters<typeof client.action.package_search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_search', keyArgs] as const
}

export function getActionPackageSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_search.get>>['error'], null>,
>(options?: Parameters<typeof client.action.package_search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.action.package_search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionPackageSearchQueryKey>
  >({
    queryKey: getActionPackageSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.package_search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionPackageSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPackageSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionPackageSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionPackageShowQueryKey(
  options?: Parameters<typeof client.action.package_show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/package_show', keyArgs] as const
}

export function getActionPackageShowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_show.get>>['error'], null>,
>(options?: Parameters<typeof client.action.package_show.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.action.package_show.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionPackageShowQueryKey>
  >({
    queryKey: getActionPackageShowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.package_show.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionPackageShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPackageShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_show.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.package_show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPackageShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionPackageShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionRelatedListQueryKey(
  options?: Parameters<typeof client.action.related_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/related_list', keyArgs] as const
}

export function getActionRelatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.related_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.related_list.get>>['error'], null>,
>(options?: Parameters<typeof client.action.related_list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.action.related_list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionRelatedListQueryKey>
  >({
    queryKey: getActionRelatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.related_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.related_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRelatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.related_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionRelatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRelatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.related_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.related_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.related_list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRelatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.related_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionRelatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionResourceSearchQueryKey(
  options?: Parameters<typeof client.action.resource_search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/resource_search', keyArgs] as const
}

export function getActionResourceSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.resource_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.resource_search.get>>['error'], null>,
>(options?: Parameters<typeof client.action.resource_search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.action.resource_search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionResourceSearchQueryKey>
  >({
    queryKey: getActionResourceSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.resource_search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.resource_search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResourceSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.resource_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionResourceSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionResourceSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.resource_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.resource_search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.resource_search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResourceSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.resource_search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionResourceSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionResourceShowQueryKey(
  options?: Parameters<typeof client.action.resource_show.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/resource_show', keyArgs] as const
}

export function getActionResourceShowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.resource_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.resource_show.get>>['error'], null>,
>(options?: Parameters<typeof client.action.resource_show.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.action.resource_show.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionResourceShowQueryKey>
  >({
    queryKey: getActionResourceShowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.resource_show.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.resource_show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResourceShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.resource_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionResourceShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionResourceShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.resource_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.resource_show.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.action.resource_show.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResourceShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.resource_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionResourceShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionStatusShowQueryKey() {
  return ['action', '/action/status_show'] as const
}

export function getActionStatusShowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.status_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.status_show.get>>['error'], null>,
>(options?: Parameters<typeof client.action.status_show.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.action.status_show.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionStatusShowQueryKey>
  >({
    queryKey: getActionStatusShowQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.status_show.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.action.status_show.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActionStatusShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.status_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionStatusShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionStatusShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.status_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.status_show.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.action.status_show.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActionStatusShowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.status_show.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionStatusShowQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getActionTagListQueryKey(
  options?: Parameters<typeof client.action.tag_list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['action', '/action/tag_list', keyArgs] as const
}

export function getActionTagListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.tag_list.get>>['error'], null>,
>(options?: Parameters<typeof client.action.tag_list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActionTagListQueryKey>
  >({
    queryKey: getActionTagListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action.tag_list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTagList<
  TData = Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.tag_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.tag_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActionTagListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTagList<
  TData = Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.tag_list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActionTagListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.tag_list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActionTagListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
