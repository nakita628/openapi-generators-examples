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

export function getAboutKey() {
  return ['about'] as const
}

export function getAppsKey() {
  return ['apps'] as const
}

export function getChangesKey() {
  return ['changes'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getDrivesKey() {
  return ['drives'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getTeamdrivesKey() {
  return ['teamdrives'] as const
}

export function getAboutQueryKey() {
  return ['about', '/about'] as const
}

export function getAboutQueryOptions(options?: Parameters<typeof client.about.get>[0]) {
  return {
    queryKey: getAboutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAbout<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
          ReturnType<typeof getAboutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAboutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.about.get({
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

export function getAppsQueryKey(options?: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions(options?: Parameters<typeof client.apps.get>[0]) {
  return {
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.get({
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

export function getAppsAppIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return ['apps', '/apps/{appId}', toValue(params)] as const
}

export function getAppsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChangesQueryKey(options: Parameters<typeof client.changes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changes', '/changes', keyArgs] as const
}

export function getChangesQueryOptions(options: Parameters<typeof client.changes.get>[0]) {
  return {
    queryKey: getChangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.changes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChanges<
  TData = Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.changes.get>>, { error: null }>['data'],
          ReturnType<typeof getChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.changes.get({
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

export function getChangesStartPageTokenQueryKey(
  options?: Parameters<typeof client.changes.startPageToken.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['changes', '/changes/startPageToken', keyArgs] as const
}

export function getChangesStartPageTokenQueryOptions(
  options?: Parameters<typeof client.changes.startPageToken.get>[0],
) {
  return {
    queryKey: getChangesStartPageTokenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.changes.startPageToken.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChangesStartPageToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.changes.startPageToken.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.changes.startPageToken.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.changes.startPageToken.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.changes.startPageToken.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChangesStartPageTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.changes.startPageToken.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChangesStartPageTokenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.changes.startPageToken.get({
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

export function getPostChangesWatchMutationKey() {
  return ['changes', '/changes/watch', 'POST'] as const
}

export function getPostChangesWatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.changes.watch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.changes.watch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.changes.watch.post>[0]
      options: Parameters<typeof client.changes.watch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangesWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changes.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangesWatch<
  TError = Exclude<Awaited<ReturnType<typeof client.changes.watch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changes.watch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.changes.watch.post>[0]
            options: Parameters<typeof client.changes.watch.post>[1]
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
  const mutationDefaults = getPostChangesWatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelsStopMutationKey() {
  return ['channels', '/channels/stop', 'POST'] as const
}

export function getPostChannelsStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.stop.post>[0]
      options?: Parameters<typeof client.channels.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.stop.post>[0]
            options?: Parameters<typeof client.channels.stop.post>[1]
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
  const mutationDefaults = getPostChannelsStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDrivesQueryKey(options?: Parameters<typeof client.drives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drives', '/drives', keyArgs] as const
}

export function getDrivesQueryOptions(options?: Parameters<typeof client.drives.get>[0]) {
  return {
    queryKey: getDrivesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.drives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDrives<
  TData = Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.drives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.drives.get>>, { error: null }>['data'],
          ReturnType<typeof getDrivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.drives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDrivesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.drives.get({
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

export function getPostDrivesMutationKey() {
  return ['drives', '/drives', 'POST'] as const
}

export function getPostDrivesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.drives.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.drives.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.drives.post>[0]
      options: Parameters<typeof client.drives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDrivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrives<
  TError = Exclude<Awaited<ReturnType<typeof client.drives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.drives.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.drives.post>[0]
            options: Parameters<typeof client.drives.post>[1]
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
  const mutationDefaults = getPostDrivesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDrivesDriveIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>,
  options?: Parameters<ReturnType<typeof client.drives>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['drives', '/drives/{driveId}', toValue(params), keyArgs] as const
}

export function getDrivesDriveIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>,
  options?: Parameters<ReturnType<typeof client.drives>['get']>[0],
) {
  return {
    queryKey: computed(() => getDrivesDriveIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .drives(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDrivesDriveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drives>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDrivesDriveIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.drives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDrivesDriveIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .drives(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDrivesDriveIdMutationKey() {
  return ['drives', '/drives/{driveId}', 'DELETE'] as const
}

export function getDeleteDrivesDriveIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drives>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.drives>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.drives>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDrivesDriveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDrivesDriveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drives>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.drives>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.drives>['delete']>[1]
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
  const mutationDefaults = getDeleteDrivesDriveIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDrivesDriveIdMutationKey() {
  return ['drives', '/drives/{driveId}', 'PATCH'] as const
}

export function getPatchDrivesDriveIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drives>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.drives>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.drives>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDrivesDriveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDrivesDriveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.drives>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drives>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.drives>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.drives>['patch']>[1]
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
  const mutationDefaults = getPatchDrivesDriveIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDrivesDriveIdHideMutationKey() {
  return ['drives', '/drives/{driveId}/hide', 'POST'] as const
}

export function getPostDrivesDriveIdHideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drives>['hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drives>['hide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.drives>['hide']['post']>[0]
      options?: Parameters<ReturnType<typeof client.drives>['hide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDrivesDriveIdHideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives(toValue(params)).hide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrivesDriveIdHide<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drives>['hide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drives>['hide']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.drives>['hide']['post']>[0]
            options?: Parameters<ReturnType<typeof client.drives>['hide']['post']>[1]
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
  const mutationDefaults = getPostDrivesDriveIdHideMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDrivesDriveIdUnhideMutationKey() {
  return ['drives', '/drives/{driveId}/unhide', 'POST'] as const
}

export function getPostDrivesDriveIdUnhideMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drives>['unhide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.drives>['unhide']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.drives>['unhide']['post']>[0]
      options?: Parameters<ReturnType<typeof client.drives>['unhide']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDrivesDriveIdUnhideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.drives(toValue(params)).unhide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDrivesDriveIdUnhide<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.drives>['unhide']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.drives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.drives>['unhide']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.drives>['unhide']['post']>[0]
            options?: Parameters<ReturnType<typeof client.drives>['unhide']['post']>[1]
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
  const mutationDefaults = getPostDrivesDriveIdUnhideMutationOptions<TError, TOnMutateResult>(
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

export function getFilesQueryKey(options?: Parameters<typeof client.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files', keyArgs] as const
}

export function getFilesQueryOptions(options?: Parameters<typeof client.files.get>[0]) {
  return {
    queryKey: getFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.files.get>>, { error: null }>['data'],
          ReturnType<typeof getFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files.get({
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

export function getPostFilesMutationKey() {
  return ['files', '/files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.files.post>[0]
      options?: Parameters<typeof client.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.files.post>[0]
            options?: Parameters<typeof client.files.post>[1]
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
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesGenerateIdsQueryKey(
  options?: Parameters<typeof client.files.generateIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/generateIds', keyArgs] as const
}

export function getFilesGenerateIdsQueryOptions(
  options?: Parameters<typeof client.files.generateIds.get>[0],
) {
  return {
    queryKey: getFilesGenerateIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files.generateIds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFilesGenerateIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.files.generateIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.files.generateIds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.files.generateIds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.files.generateIds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesGenerateIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.files.generateIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFilesGenerateIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files.generateIds.get({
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

export function getDeleteFilesTrashMutationKey() {
  return ['files', '/files/trash', 'DELETE'] as const
}

export function getDeleteFilesTrashMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.files.trash.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.files.trash.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.files.trash.delete>[0]
      options?: Parameters<typeof client.files.trash.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files.trash.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesTrash<
  TError = Exclude<Awaited<ReturnType<typeof client.files.trash.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.files.trash.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.files.trash.delete>[0]
            options?: Parameters<typeof client.files.trash.delete>[1]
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
  const mutationDefaults = getDeleteFilesTrashMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}', toValue(params), keyArgs] as const
}

export function getFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdMutationKey() {
  return ['files', '/files/{fileId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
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
  const mutationDefaults = getDeleteFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFilesFileIdMutationKey() {
  return ['files', '/files/{fileId}', 'PATCH'] as const
}

export function getPatchFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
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
  const mutationDefaults = getPatchFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/comments', toValue(params), keyArgs] as const
}

export function getFilesFileIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFilesFileIdCommentsMutationKey() {
  return ['files', '/files/{fileId}/comments', 'POST'] as const
}

export function getPostFilesFileIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['comments']['post']>[1]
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
  const mutationDefaults = getPostFilesFileIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getFilesFileIdCommentsCommentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'files',
    '/files/{fileId}/comments/{commentId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getFilesFileIdCommentsCommentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdCommentsCommentIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdCommentsCommentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFilesFileIdCommentsCommentIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .comments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdCommentsCommentIdMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['comments']>['delete']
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
  const mutationDefaults = getDeleteFilesFileIdCommentsCommentIdMutationOptions<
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

export function getPatchFilesFileIdCommentsCommentIdMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}', 'PATCH'] as const
}

export function getPatchFilesFileIdCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['comments']>['patch']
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
  const mutationDefaults = getPatchFilesFileIdCommentsCommentIdMutationOptions<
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

export function getFilesFileIdCommentsCommentIdRepliesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'files',
    '/files/{fileId}/comments/{commentId}/replies',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getFilesFileIdCommentsCommentIdRepliesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFilesFileIdCommentsCommentIdRepliesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments(toValue(params2))
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdCommentsCommentIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdCommentsCommentIdRepliesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.files>['comments']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFilesFileIdCommentsCommentIdRepliesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .comments(toValue(params2))
          .replies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFilesFileIdCommentsCommentIdRepliesMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}/replies', 'POST'] as const
}

export function getPostFilesFileIdCommentsCommentIdRepliesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdCommentsCommentIdRepliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments(toValue(params2))
        .replies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdCommentsCommentIdReplies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['comments']>['replies']['post']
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
  const mutationDefaults = getPostFilesFileIdCommentsCommentIdRepliesMutationOptions<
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

export function getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'files',
    '/files/{fileId}/comments/{commentId}/replies/{replyId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getFilesFileIdCommentsCommentIdRepliesReplyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments(toValue(params2))
        .replies(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdCommentsCommentIdRepliesReplyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.files>['comments']>['replies']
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
                  ReturnType<ReturnType<typeof client.files>['comments']>['replies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFilesFileIdCommentsCommentIdRepliesReplyIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .comments(toValue(params2))
          .replies(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdCommentsCommentIdRepliesReplyIdMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}/replies/{replyId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdCommentsCommentIdRepliesReplyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdCommentsCommentIdRepliesReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments(toValue(params2))
        .replies(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdCommentsCommentIdRepliesReplyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.files>['comments']>['replies']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.files>['comments']>['replies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.files>['comments']>['replies']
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
  const mutationDefaults = getDeleteFilesFileIdCommentsCommentIdRepliesReplyIdMutationOptions<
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

export function getPatchFilesFileIdCommentsCommentIdRepliesReplyIdMutationKey() {
  return ['files', '/files/{fileId}/comments/{commentId}/replies/{replyId}', 'PATCH'] as const
}

export function getPatchFilesFileIdCommentsCommentIdRepliesReplyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdCommentsCommentIdRepliesReplyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .comments(toValue(params2))
        .replies(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdCommentsCommentIdRepliesReplyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.files>['comments']>['replies']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.files>['comments']>['replies']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.files>['comments']>['replies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.files>['comments']>['replies']
              >['patch']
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
  const mutationDefaults = getPatchFilesFileIdCommentsCommentIdRepliesReplyIdMutationOptions<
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

export function getPostFilesFileIdCopyMutationKey() {
  return ['files', '/files/{fileId}/copy', 'POST'] as const
}

export function getPostFilesFileIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['copy']['post']>[1]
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
  const mutationDefaults = getPostFilesFileIdCopyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options: Parameters<ReturnType<typeof client.files>['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/export', toValue(params), keyArgs] as const
}

export function getFilesFileIdExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options: Parameters<ReturnType<typeof client.files>['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdExportQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .export.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.files>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdExportQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .export.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFilesFileIdListLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['listLabels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/listLabels', toValue(params), keyArgs] as const
}

export function getFilesFileIdListLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['listLabels']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdListLabelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .listLabels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdListLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['listLabels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdListLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['listLabels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdListLabelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .listLabels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFilesFileIdModifyLabelsMutationKey() {
  return ['files', '/files/{fileId}/modifyLabels', 'POST'] as const
}

export function getPostFilesFileIdModifyLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['modifyLabels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['modifyLabels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['modifyLabels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['modifyLabels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdModifyLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).modifyLabels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdModifyLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['modifyLabels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['modifyLabels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['modifyLabels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['modifyLabels']['post']>[1]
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
  const mutationDefaults = getPostFilesFileIdModifyLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getFilesFileIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/permissions', toValue(params), keyArgs] as const
}

export function getFilesFileIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdPermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdPermissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFilesFileIdPermissionsMutationKey() {
  return ['files', '/files/{fileId}/permissions', 'POST'] as const
}

export function getPostFilesFileIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['permissions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['permissions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['permissions']['post']>[1]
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
  const mutationDefaults = getPostFilesFileIdPermissionsMutationOptions<TError, TOnMutateResult>(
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

export function getFilesFileIdPermissionsPermissionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['permissions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'files',
    '/files/{fileId}/permissions/{permissionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getFilesFileIdPermissionsPermissionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['permissions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getFilesFileIdPermissionsPermissionIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .permissions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdPermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['permissions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdPermissionsPermissionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFilesFileIdPermissionsPermissionIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .permissions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdPermissionsPermissionIdMutationKey() {
  return ['files', '/files/{fileId}/permissions/{permissionId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['permissions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .permissions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['permissions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.files>['permissions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['permissions']>['delete']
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
  const mutationDefaults = getDeleteFilesFileIdPermissionsPermissionIdMutationOptions<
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

export function getPatchFilesFileIdPermissionsPermissionIdMutationKey() {
  return ['files', '/files/{fileId}/permissions/{permissionId}', 'PATCH'] as const
}

export function getPatchFilesFileIdPermissionsPermissionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['permissions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdPermissionsPermissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .permissions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['permissions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.files>['permissions']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['permissions']>['patch']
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
  const mutationDefaults = getPatchFilesFileIdPermissionsPermissionIdMutationOptions<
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

export function getFilesFileIdRevisionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{fileId}/revisions', toValue(params), keyArgs] as const
}

export function getFilesFileIdRevisionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: Parameters<ReturnType<typeof client.files>['revisions']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdRevisionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['revisions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdRevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFilesFileIdRevisionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .revisions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFilesFileIdRevisionsRevisionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['revisions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'files',
    '/files/{fileId}/revisions/{revisionId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getFilesFileIdRevisionsRevisionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['revisions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFilesFileIdRevisionsRevisionIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .files(toValue(params))
        .revisions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFilesFileIdRevisionsRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['revisions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilesFileIdRevisionsRevisionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getFilesFileIdRevisionsRevisionIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .files(toValue(params))
          .revisions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdRevisionsRevisionIdMutationKey() {
  return ['files', '/files/{fileId}/revisions/{revisionId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdRevisionsRevisionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['revisions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdRevisionsRevisionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .revisions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['revisions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['revisions']>['delete']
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
  const mutationDefaults = getDeleteFilesFileIdRevisionsRevisionIdMutationOptions<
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

export function getPatchFilesFileIdRevisionsRevisionIdMutationKey() {
  return ['files', '/files/{fileId}/revisions/{revisionId}', 'PATCH'] as const
}

export function getPatchFilesFileIdRevisionsRevisionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['revisions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesFileIdRevisionsRevisionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .files(toValue(params))
        .revisions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFilesFileIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.files>['revisions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.files>['revisions']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.files>['revisions']>['patch']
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
  const mutationDefaults = getPatchFilesFileIdRevisionsRevisionIdMutationOptions<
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

export function getPostFilesFileIdWatchMutationKey() {
  return ['files', '/files/{fileId}/watch', 'POST'] as const
}

export function getPostFilesFileIdWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['watch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['watch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['watch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(toValue(params)).watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.files>['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['watch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['watch']['post']>[1]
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
  const mutationDefaults = getPostFilesFileIdWatchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamdrivesQueryKey(options?: Parameters<typeof client.teamdrives.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teamdrives', '/teamdrives', keyArgs] as const
}

export function getTeamdrivesQueryOptions(options?: Parameters<typeof client.teamdrives.get>[0]) {
  return {
    queryKey: getTeamdrivesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teamdrives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamdrives<
  TData = Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teamdrives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teamdrives.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamdrivesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teamdrives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamdrivesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teamdrives.get({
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

export function getPostTeamdrivesMutationKey() {
  return ['teamdrives', '/teamdrives', 'POST'] as const
}

export function getPostTeamdrivesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teamdrives.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teamdrives.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teamdrives.post>[0]
      options: Parameters<typeof client.teamdrives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamdrivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teamdrives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamdrives<
  TError = Exclude<Awaited<ReturnType<typeof client.teamdrives.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.teamdrives.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.teamdrives.post>[0]
            options: Parameters<typeof client.teamdrives.post>[1]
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
  const mutationDefaults = getPostTeamdrivesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamdrivesTeamDriveIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teamdrives>[0]>,
  options?: Parameters<ReturnType<typeof client.teamdrives>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teamdrives', '/teamdrives/{teamDriveId}', toValue(params), keyArgs] as const
}

export function getTeamdrivesTeamDriveIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teamdrives>[0]>,
  options?: Parameters<ReturnType<typeof client.teamdrives>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamdrivesTeamDriveIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teamdrives(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamdrivesTeamDriveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teamdrives>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teamdrives>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamdrivesTeamDriveIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teamdrives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamdrivesTeamDriveIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teamdrives(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTeamdrivesTeamDriveIdMutationKey() {
  return ['teamdrives', '/teamdrives/{teamDriveId}', 'DELETE'] as const
}

export function getDeleteTeamdrivesTeamDriveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teamdrives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teamdrives>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teamdrives>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.teamdrives>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamdrivesTeamDriveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teamdrives(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamdrivesTeamDriveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teamdrives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teamdrives>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.teamdrives>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.teamdrives>['delete']>[1]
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
  const mutationDefaults = getDeleteTeamdrivesTeamDriveIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTeamdrivesTeamDriveIdMutationKey() {
  return ['teamdrives', '/teamdrives/{teamDriveId}', 'PATCH'] as const
}

export function getPatchTeamdrivesTeamDriveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teamdrives>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teamdrives>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teamdrives>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.teamdrives>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTeamdrivesTeamDriveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teamdrives(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTeamdrivesTeamDriveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teamdrives>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teamdrives>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teamdrives>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.teamdrives>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.teamdrives>['patch']>[1]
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
  const mutationDefaults = getPatchTeamdrivesTeamDriveIdMutationOptions<TError, TOnMutateResult>(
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
