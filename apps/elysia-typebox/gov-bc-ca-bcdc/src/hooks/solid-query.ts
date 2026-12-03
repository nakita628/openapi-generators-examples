import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createActionOrganizationActivityList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_activity_list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_activity_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationActivityListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_activity_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionOrganizationActivityListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionOrganizationActivityListHtml<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_activity_list_html.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationActivityListHtmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_activity_list_html.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionOrganizationActivityListHtmlQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionOrganizationAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationAutocompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_autocomplete.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionOrganizationAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionOrganizationFollowerCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_follower_count.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_follower_count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationFollowerCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_follower_count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionOrganizationFollowerCountQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionOrganizationFollowerList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_follower_list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_follower_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationFollowerListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_follower_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionOrganizationFollowerListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionOrganizationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.organization_list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionOrganizationListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionOrganizationListForUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_list_for_user.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationListForUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_list_for_user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionOrganizationListForUserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionOrganizationRevisionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.organization_revision_list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_revision_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationRevisionListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_revision_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionOrganizationRevisionListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionOrganizationShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.organization_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.organization_show.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.organization_show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionOrganizationShowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.organization_show.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionOrganizationShowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionPackageActivityList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_activity_list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_activity_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPackageActivityListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_activity_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionPackageActivityListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionPackageActivityListHtml<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_activity_list_html.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPackageActivityListHtmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_activity_list_html.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionPackageActivityListHtmlQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionPackageAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_autocomplete.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPackageAutocompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_autocomplete.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionPackageAutocompleteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionPackageList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPackageListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionPackageListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionPackageRelationshipsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_relationships_list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_relationships_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPackageRelationshipsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_relationships_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionPackageRelationshipsListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createActionPackageRevisionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action.package_revision_list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_revision_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPackageRevisionListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_revision_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionPackageRevisionListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionPackageSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPackageSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionPackageSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionPackageShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.package_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.package_show.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.package_show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPackageShowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.package_show.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionPackageShowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionRelatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.related_list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.related_list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.related_list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionRelatedListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.related_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionRelatedListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionResourceSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.resource_search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.resource_search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.resource_search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionResourceSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.resource_search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionResourceSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionResourceShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.resource_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.resource_show.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.resource_show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionResourceShowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.resource_show.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionResourceShowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionStatusShow<
  TData = Extract<
    Awaited<ReturnType<typeof client.action.status_show.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.status_show.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action.status_show.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionStatusShowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.status_show.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionStatusShowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createActionTagList<
  TData = Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.action.tag_list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.action.tag_list.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getActionTagListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.action.tag_list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getActionTagListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
