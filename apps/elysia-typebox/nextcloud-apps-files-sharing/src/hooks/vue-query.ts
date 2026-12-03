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

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getIndexPhpSTokenPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['s']>[0]>,
) {
  return ['index.php', '/index.php/s/{token}/preview', toValue(params)] as const
}

export function getIndexPhpSTokenPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['s']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['index.php']['s']>['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getIndexPhpSTokenPreviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php']
        .s(toValue(params))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpSTokenPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['index.php']['s']>['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['index.php']['s']>['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['s']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['index.php']['s']>['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['index.php']['s']>['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpSTokenPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['index.php']['s']>['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpSTokenPreviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php']
          .s(toValue(params))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAppsFilesSharingPublicpreviewTokenQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['files_sharing']['publicpreview']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['files_sharing']['publicpreview']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'index.php',
    '/index.php/apps/files_sharing/publicpreview/{token}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getIndexPhpAppsFilesSharingPublicpreviewTokenQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['files_sharing']['publicpreview']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['files_sharing']['publicpreview']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIndexPhpAppsFilesSharingPublicpreviewTokenQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.files_sharing
        .publicpreview(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsFilesSharingPublicpreviewToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['index.php']['apps']['files_sharing']['publicpreview']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['index.php']['apps']['files_sharing']['publicpreview']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['files_sharing']['publicpreview']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['index.php']['apps']['files_sharing']['publicpreview']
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
                  (typeof client)['index.php']['apps']['files_sharing']['publicpreview']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsFilesSharingPublicpreviewTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['files_sharing']['publicpreview']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIndexPhpAppsFilesSharingPublicpreviewTokenQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.files_sharing
          .publicpreview(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostIndexPhpAppsFilesSharingShareinfoMutationKey() {
  return ['index.php', '/index.php/apps/files_sharing/shareinfo', 'POST'] as const
}

export function getPostIndexPhpAppsFilesSharingShareinfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['files_sharing']['shareinfo']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['index.php']['apps']['files_sharing']['shareinfo']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['index.php']['apps']['files_sharing']['shareinfo']['post']
      >[0]
      options?: Parameters<
        (typeof client)['index.php']['apps']['files_sharing']['shareinfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpAppsFilesSharingShareinfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].apps.files_sharing.shareinfo.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexPhpAppsFilesSharingShareinfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['files_sharing']['shareinfo']['post']>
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
              ReturnType<(typeof client)['index.php']['apps']['files_sharing']['shareinfo']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['index.php']['apps']['files_sharing']['shareinfo']['post']
            >[0]
            options?: Parameters<
              (typeof client)['index.php']['apps']['files_sharing']['shareinfo']['post']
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
  const mutationDefaults = getPostIndexPhpAppsFilesSharingShareinfoMutationOptions<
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

export function getOcsV2PhpAppsFilesSharingApiV1SharesQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/shares', keyArgs] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1SharesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1SharesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.shares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1Shares<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1SharesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1SharesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.shares.get({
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

export function getPostOcsV2PhpAppsFilesSharingApiV1SharesMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/shares', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesSharingApiV1SharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['post']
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
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesSharingApiV1SharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.shares.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesSharingApiV1Shares<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['post']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesSharingApiV1SharesMutationOptions<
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

export function getOcsV2PhpAppsFilesSharingApiV1SharesInheritedQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['inherited']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited', keyArgs] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1SharesInheritedQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['inherited']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1SharesInheritedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.files_sharing.api.v1.shares.inherited.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1SharesInherited<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['inherited']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['inherited']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['inherited']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['inherited']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1SharesInheritedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['inherited']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1SharesInheritedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.files_sharing.api.v1.shares.inherited.get({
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

export function getOcsV2PhpAppsFilesSharingApiV1SharesPendingQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending'] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1SharesPendingQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1SharesPendingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.files_sharing.api.v1.shares.pending.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1SharesPending<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1SharesPendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1SharesPendingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.files_sharing.api.v1.shares.pending.get({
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

export function getOcsV2PhpAppsFilesSharingApiV1SharesIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1SharesIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpAppsFilesSharingApiV1SharesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
        .shares(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1SharesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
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
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1SharesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpAppsFilesSharingApiV1SharesIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
          .shares(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsFilesSharingApiV1SharesIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsFilesSharingApiV1SharesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsFilesSharingApiV1SharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
        .shares(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsFilesSharingApiV1SharesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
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
  const mutationDefaults = getPutOcsV2PhpAppsFilesSharingApiV1SharesIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsFilesSharingApiV1SharesIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsFilesSharingApiV1SharesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsFilesSharingApiV1SharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
        .shares(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsFilesSharingApiV1SharesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsFilesSharingApiV1SharesIdMutationOptions<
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

export function getPostOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/shares/{id}/send-email', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['send-email']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
          >['send-email']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['send-email']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['send-email']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
        .shares(toValue(params))
        ['send-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
        >['send-email']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
                >['send-email']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
              >['send-email']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']
              >['send-email']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmailMutationOptions<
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

export function getPostOcsV2PhpAppsFilesSharingApiV1SharesPendingIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/{id}', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesSharingApiV1SharesPendingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesSharingApiV1SharesPendingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.shares
        .pending(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesSharingApiV1SharesPendingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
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
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['shares']['pending']
              >['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesSharingApiV1SharesPendingIdMutationOptions<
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

export function getOcsV2PhpAppsFilesSharingApiV1DeletedsharesQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares'] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1DeletedsharesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1DeletedsharesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.files_sharing.api.v1.deletedshares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1Deletedshares<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1DeletedsharesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1DeletedsharesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.files_sharing.api.v1.deletedshares.get({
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

export function getPostOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/{id}', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
        .deletedshares(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesSharingApiV1DeletedsharesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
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
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['deletedshares']
              >['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesSharingApiV1DeletedsharesIdMutationOptions<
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

export function getOcsV2PhpAppsFilesSharingApiV1ShareesQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/sharees', keyArgs] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1ShareesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1ShareesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.sharees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1Sharees<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1ShareesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1ShareesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.sharees.get({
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

export function getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees_recommended']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/sharees_recommended', keyArgs] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees_recommended']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.files_sharing.api.v1.sharees_recommended.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1ShareesRecommended<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees_recommended']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees_recommended']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees_recommended']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees_recommended']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['sharees_recommended']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1ShareesRecommendedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.files_sharing.api.v1.sharees_recommended.get({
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

export function getOcsV2PhpAppsFilesSharingApiV1RemoteSharesQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares'] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1RemoteSharesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1RemoteSharesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.files_sharing.api.v1.remote_shares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1RemoteShares<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1RemoteSharesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1RemoteSharesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.files_sharing.api.v1.remote_shares.get({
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

export function getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending'] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.files_sharing.api.v1.remote_shares.pending.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1RemoteSharesPending<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.files_sharing.api.v1.remote_shares.pending.get({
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

export function getPostOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.remote_shares
        .pending(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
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
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
              >['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/{id}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.remote_shares
        .pending(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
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
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']['pending']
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
    getDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingIdMutationOptions<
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

export function getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
    >[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}',
    toValue(params),
  ] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
        .remote_shares(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1RemoteSharesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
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
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
          .remote_shares(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1
        .remote_shares(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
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
                  (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['remote_shares']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesIdMutationOptions<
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

export function getOcsV2PhpAppsFilesSharingApiV1TokenQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/files_sharing/api/v1/token'] as const
}

export function getOcsV2PhpAppsFilesSharingApiV1TokenQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['token']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesSharingApiV1TokenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesSharingApiV1Token<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['token']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['token']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['token']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['token']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesSharingApiV1TokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files_sharing']['api']['v1']['token']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesSharingApiV1TokenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files_sharing.api.v1.token.get({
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
