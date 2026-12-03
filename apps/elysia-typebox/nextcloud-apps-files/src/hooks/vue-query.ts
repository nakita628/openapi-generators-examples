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

export function getIndexPhpAppsFilesApiV1ThumbnailXYFileQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
      >
    >[0]
  >,
) {
  return [
    'index.php',
    '/index.php/apps/files/api/v1/thumbnail/{x}/{y}/{file}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getIndexPhpAppsFilesApiV1ThumbnailXYFileQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
      >
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
      >
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIndexPhpAppsFilesApiV1ThumbnailXYFileQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.files.api.v1
        .thumbnail(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsFilesApiV1ThumbnailXYFile<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
          >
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
            ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
      >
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
                    ReturnType<
                      (typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']
                    >
                  >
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
                    ReturnType<
                      (typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']
                    >
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsFilesApiV1ThumbnailXYFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
        >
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
        getIndexPhpAppsFilesApiV1ThumbnailXYFileQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.files.api.v1
          .thumbnail(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsFilesApiV1DirectEditingQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/directEditing'] as const
}

export function getOcsV2PhpAppsFilesApiV1DirectEditingQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesApiV1DirectEditingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.directEditing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesApiV1DirectEditing<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesApiV1DirectEditingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesApiV1DirectEditingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.directEditing.get({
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

export function getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
      >
    >[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/files/api/v1/directEditing/templates/{editorId}/{creatorId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
      >
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
      >
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.directEditing
        .templates(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
          >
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
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
    >[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
      >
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
                  ReturnType<
                    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
                  >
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
                    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
        >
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
        getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.directEditing
          .templates(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsFilesApiV1DirectEditingOpenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/directEditing/open', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1DirectEditingOpenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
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
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1DirectEditingOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.directEditing.open.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1DirectEditingOpen<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1DirectEditingOpenMutationOptions<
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

export function getPostOcsV2PhpAppsFilesApiV1DirectEditingCreateMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/directEditing/create', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1DirectEditingCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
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
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1DirectEditingCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.files.api.v1.directEditing.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1DirectEditingCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1DirectEditingCreateMutationOptions<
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

export function getOcsV2PhpAppsFilesApiV1TemplatesQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/templates'] as const
}

export function getOcsV2PhpAppsFilesApiV1TemplatesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesApiV1TemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesApiV1Templates<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']>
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesApiV1TemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesApiV1TemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates.get({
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

export function getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
    >[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/files/api/v1/templates/fields/{fileId}',
    toValue(params),
  ] as const
}

export function getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates
        .fields(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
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
                  (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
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
                  (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates
          .fields(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsFilesApiV1TemplatesCreateMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/templates/create', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1TemplatesCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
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
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1TemplatesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1TemplatesCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1TemplatesCreateMutationOptions<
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

export function getPostOcsV2PhpAppsFilesApiV1TemplatesPathMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/templates/path', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1TemplatesPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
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
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1TemplatesPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates.path.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1TemplatesPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1TemplatesPathMutationOptions<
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

export function getPostOcsV2PhpAppsFilesApiV1TransferownershipMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/transferownership', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1TransferownershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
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
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1TransferownershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.transferownership.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1Transferownership<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1TransferownershipMutationOptions<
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

export function getPostOcsV2PhpAppsFilesApiV1TransferownershipIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/transferownership/{id}', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1TransferownershipIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1TransferownershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1
        .transferownership(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1TransferownershipId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1TransferownershipIdMutationOptions<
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

export function getDeleteOcsV2PhpAppsFilesApiV1TransferownershipIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/transferownership/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsFilesApiV1TransferownershipIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsFilesApiV1TransferownershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1
        .transferownership(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsFilesApiV1TransferownershipId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsFilesApiV1TransferownershipIdMutationOptions<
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

export function getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/openlocaleditor', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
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
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.openlocaleditor.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1Openlocaleditor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorMutationOptions<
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

export function getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/openlocaleditor/{token}', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1
        .openlocaleditor(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1OpenlocaleditorToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenMutationOptions<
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

export function getOcsV2PhpAppsFilesApiV1FolderTreeQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/folder-tree', keyArgs] as const
}

export function getOcsV2PhpAppsFilesApiV1FolderTreeQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsFilesApiV1FolderTreeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1['folder-tree'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsFilesApiV1FolderTree<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']>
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsFilesApiV1FolderTreeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsFilesApiV1FolderTreeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1['folder-tree'].get({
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

export function getPostOcsV2PhpAppsFilesApiV1ConvertMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/convert', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1ConvertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1ConvertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.convert.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1Convert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']>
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1ConvertMutationOptions<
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

export function getPostOcsV2PhpAppsFilesApiV1OpenedMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/opened', 'POST'] as const
}

export function getPostOcsV2PhpAppsFilesApiV1OpenedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsFilesApiV1OpenedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.opened.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsFilesApiV1Opened<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']>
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
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsFilesApiV1OpenedMutationOptions<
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
