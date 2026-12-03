import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpAppsDashboardApiV1WidgetItemsQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widget-items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/dashboard/api/v1/widget-items', keyArgs] as const
}

export function getOcsV2PhpAppsDashboardApiV1WidgetItemsQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widget-items']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsDashboardApiV1WidgetItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v1['widget-items'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDashboardApiV1WidgetItems<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widget-items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widget-items']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widget-items']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widget-items']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDashboardApiV1WidgetItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widget-items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsDashboardApiV1WidgetItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v1[
          'widget-items'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsDashboardApiV2WidgetItemsQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v2']['widget-items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/dashboard/api/v2/widget-items', keyArgs] as const
}

export function getOcsV2PhpAppsDashboardApiV2WidgetItemsQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v2']['widget-items']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsDashboardApiV2WidgetItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v2['widget-items'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDashboardApiV2WidgetItems<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v2']['widget-items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v2']['widget-items']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v2']['widget-items']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v2']['widget-items']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDashboardApiV2WidgetItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v2']['widget-items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsDashboardApiV2WidgetItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v2[
          'widget-items'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsDashboardApiV1WidgetsQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/dashboard/api/v1/widgets'] as const
}

export function getOcsV2PhpAppsDashboardApiV1WidgetsQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widgets']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsDashboardApiV1WidgetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v1.widgets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDashboardApiV1Widgets<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widgets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widgets']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widgets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widgets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDashboardApiV1WidgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v1']['widgets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsDashboardApiV1WidgetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v1.widgets.get({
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

export function getOcsV2PhpAppsDashboardApiV3LayoutQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/dashboard/api/v3/layout'] as const
}

export function getOcsV2PhpAppsDashboardApiV3LayoutQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsDashboardApiV3LayoutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v3.layout.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDashboardApiV3Layout<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDashboardApiV3LayoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsDashboardApiV3LayoutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v3.layout.get({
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

export function getPostOcsV2PhpAppsDashboardApiV3LayoutMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/dashboard/api/v3/layout', 'POST'] as const
}

export function getPostOcsV2PhpAppsDashboardApiV3LayoutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsDashboardApiV3LayoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v3.layout.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsDashboardApiV3Layout<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['post']>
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
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['layout']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsDashboardApiV3LayoutMutationOptions<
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

export function getOcsV2PhpAppsDashboardApiV3StatusesQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/dashboard/api/v3/statuses'] as const
}

export function getOcsV2PhpAppsDashboardApiV3StatusesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsDashboardApiV3StatusesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v3.statuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsDashboardApiV3Statuses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsDashboardApiV3StatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsDashboardApiV3StatusesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v3.statuses.get({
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

export function getPostOcsV2PhpAppsDashboardApiV3StatusesMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/dashboard/api/v3/statuses', 'POST'] as const
}

export function getPostOcsV2PhpAppsDashboardApiV3StatusesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsDashboardApiV3StatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.dashboard.api.v3.statuses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsDashboardApiV3Statuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['post']
      >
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
                (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['dashboard']['api']['v3']['statuses']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsDashboardApiV3StatusesMutationOptions<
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
