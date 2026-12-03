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

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV1FilesFileKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}', toValue(params), keyArgs] as const
}

export function getV1FilesFileKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyNodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options: Parameters<ReturnType<typeof client.v1.files>['nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}/nodes', toValue(params), keyArgs] as const
}

export function getV1FilesFileKeyNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options: Parameters<ReturnType<typeof client.v1.files>['nodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyNodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .nodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.files>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyNodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .nodes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ImagesFileKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.images>[0]>,
  options: Parameters<ReturnType<typeof client.v1.images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/images/{file_key}', toValue(params), keyArgs] as const
}

export function getV1ImagesFileKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.images>[0]>,
  options: Parameters<ReturnType<typeof client.v1.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ImagesFileKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .images(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ImagesFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.images>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ImagesFileKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ImagesFileKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
) {
  return ['v1', '/v1/files/{file_key}/images', toValue(params)] as const
}

export function getV1FilesFileKeyImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyImagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyImagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyMetaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
) {
  return ['v1', '/v1/files/{file_key}/meta', toValue(params)] as const
}

export function getV1FilesFileKeyMetaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['meta']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyMetaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyMetaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyMetaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .meta.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FilesFileKeyDuplicateMutationKey() {
  return ['v1', '/v1/files/{file_key}/duplicate', 'POST'] as const
}

export function getPostV1FilesFileKeyDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.files>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.files>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesFileKeyDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files(toValue(params)).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FilesFileKeyDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['duplicate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.files>['duplicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.files>['duplicate']['post']>[1]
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
  const mutationDefaults = getPostV1FilesFileKeyDuplicateMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TeamsMutationKey() {
  return ['v1', '/v1/teams', 'POST'] as const
}

export function getPostV1TeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.teams.post>[0]
      options?: Parameters<typeof client.v1.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Teams<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.teams.post>[0]
            options?: Parameters<typeof client.v1.teams.post>[1]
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
  const mutationDefaults = getPostV1TeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TeamsTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
) {
  return ['v1', '/v1/teams/{team_id}', toValue(params)] as const
}

export function getV1TeamsTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TeamsTeamIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TeamsTeamIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TeamsTeamIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .teams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TeamsTeamIdInvitesMutationKey() {
  return ['v1', '/v1/teams/{team_id}/invites', 'POST'] as const
}

export function getPostV1TeamsTeamIdInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['invites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['invites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['invites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(toValue(params)).invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['invites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.teams>['invites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.teams>['invites']['post']>[1]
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
  const mutationDefaults = getPostV1TeamsTeamIdInvitesMutationOptions<TError, TOnMutateResult>(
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

export function getV1TeamsTeamIdProjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
) {
  return ['v1', '/v1/teams/{team_id}/projects', toValue(params)] as const
}

export function getV1TeamsTeamIdProjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.teams>['projects']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TeamsTeamIdProjectsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TeamsTeamIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TeamsTeamIdProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TeamsTeamIdProjectsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .teams(toValue(params))
          .projects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdMetaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{project_id}/meta', toValue(params)] as const
}

export function getV1ProjectsProjectIdMetaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['meta']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdMetaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdMetaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdMetaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .meta.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/files', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TeamsTeamIdFoldersMutationKey() {
  return ['v1', '/v1/teams/{team_id}/folders', 'POST'] as const
}

export function getPostV1TeamsTeamIdFoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['folders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(toValue(params)).folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['folders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.teams>['folders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.teams>['folders']['post']>[1]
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
  const mutationDefaults = getPostV1TeamsTeamIdFoldersMutationOptions<TError, TOnMutateResult>(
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

export function getV2TeamsTeamIdFoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
) {
  return ['v2', '/v2/teams/{team_id}/folders', toValue(params)] as const
}

export function getV2TeamsTeamIdFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.teams>['folders']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TeamsTeamIdFoldersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .teams(toValue(params))
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TeamsTeamIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TeamsTeamIdFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TeamsTeamIdFoldersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .teams(toValue(params))
          .folders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2FoldersFolderIdFoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
) {
  return ['v2', '/v2/folders/{folder_id}/folders', toValue(params)] as const
}

export function getV2FoldersFolderIdFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.folders>['folders']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2FoldersFolderIdFoldersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .folders(toValue(params))
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2FoldersFolderIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2FoldersFolderIdFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2FoldersFolderIdFoldersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .folders(toValue(params))
          .folders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2FoldersFolderIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.folders>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/folders/{folder_id}/files', toValue(params), keyArgs] as const
}

export function getV2FoldersFolderIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.folders>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2FoldersFolderIdFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .folders(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2FoldersFolderIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2FoldersFolderIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2FoldersFolderIdFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .folders(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2FoldersFolderIdMetaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
) {
  return ['v2', '/v2/folders/{folder_id}/meta', toValue(params)] as const
}

export function getV2FoldersFolderIdMetaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.folders>['meta']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2FoldersFolderIdMetaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .folders(toValue(params))
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2FoldersFolderIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2FoldersFolderIdMetaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2FoldersFolderIdMetaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .folders(toValue(params))
          .meta.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}/versions', toValue(params), keyArgs] as const
}

export function getV1FilesFileKeyVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}/comments', toValue(params), keyArgs] as const
}

export function getV1FilesFileKeyCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FilesFileKeyCommentsMutationKey() {
  return ['v1', '/v1/files/{file_key}/comments', 'POST'] as const
}

export function getPostV1FilesFileKeyCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.files>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.files>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesFileKeyCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files(toValue(params)).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FilesFileKeyComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.files>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.files>['comments']['post']>[1]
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
  const mutationDefaults = getPostV1FilesFileKeyCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1FilesFileKeyCommentsCommentIdMutationKey() {
  return ['v1', '/v1/files/{file_key}/comments/{comment_id}', 'DELETE'] as const
}

export function getDeleteV1FilesFileKeyCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FilesFileKeyCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .comments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FilesFileKeyCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']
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
  const mutationDefaults = getDeleteV1FilesFileKeyCommentsCommentIdMutationOptions<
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

export function getV1FilesFileKeyCommentsCommentIdReactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/files/{file_key}/comments/{comment_id}/reactions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1FilesFileKeyCommentsCommentIdReactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1FilesFileKeyCommentsCommentIdReactionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .comments(toValue(params2))
        .reactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyCommentsCommentIdReactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyCommentsCommentIdReactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1FilesFileKeyCommentsCommentIdReactionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .comments(toValue(params2))
          .reactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FilesFileKeyCommentsCommentIdReactionsMutationKey() {
  return ['v1', '/v1/files/{file_key}/comments/{comment_id}/reactions', 'POST'] as const
}

export function getPostV1FilesFileKeyCommentsCommentIdReactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesFileKeyCommentsCommentIdReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .comments(toValue(params2))
        .reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FilesFileKeyCommentsCommentIdReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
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
  const mutationDefaults = getPostV1FilesFileKeyCommentsCommentIdReactionsMutationOptions<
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

export function getDeleteV1FilesFileKeyCommentsCommentIdReactionsMutationKey() {
  return ['v1', '/v1/files/{file_key}/comments/{comment_id}/reactions', 'DELETE'] as const
}

export function getDeleteV1FilesFileKeyCommentsCommentIdReactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FilesFileKeyCommentsCommentIdReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .comments(toValue(params2))
        .reactions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FilesFileKeyCommentsCommentIdReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['comments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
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
  const mutationDefaults = getDeleteV1FilesFileKeyCommentsCommentIdReactionsMutationOptions<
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

export function getV1MeQueryKey() {
  return ['v1', '/v1/me'] as const
}

export function getV1MeQueryOptions(options?: Parameters<typeof client.v1.me.get>[0]) {
  return {
    queryKey: getV1MeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Me<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
          ReturnType<typeof getV1MeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.me.get({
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

export function getV1TeamsTeamIdComponentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.teams>['components']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/teams/{team_id}/components', toValue(params), keyArgs] as const
}

export function getV1TeamsTeamIdComponentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.teams>['components']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TeamsTeamIdComponentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .components.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TeamsTeamIdComponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TeamsTeamIdComponentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['components']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TeamsTeamIdComponentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .teams(toValue(params))
          .components.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyComponentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
) {
  return ['v1', '/v1/files/{file_key}/components', toValue(params)] as const
}

export function getV1FilesFileKeyComponentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['components']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyComponentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .components.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyComponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyComponentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['components']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyComponentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .components.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ComponentsKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.components>[0]>,
) {
  return ['v1', '/v1/components/{key}', toValue(params)] as const
}

export function getV1ComponentsKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.components>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.components>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ComponentsKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .components(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ComponentsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.components>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ComponentsKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.components>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ComponentsKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .components(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TeamsTeamIdComponentSetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.teams>['component_sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/teams/{team_id}/component_sets', toValue(params), keyArgs] as const
}

export function getV1TeamsTeamIdComponentSetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.teams>['component_sets']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TeamsTeamIdComponentSetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .component_sets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TeamsTeamIdComponentSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TeamsTeamIdComponentSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['component_sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TeamsTeamIdComponentSetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .teams(toValue(params))
          .component_sets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyComponentSetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
) {
  return ['v1', '/v1/files/{file_key}/component_sets', toValue(params)] as const
}

export function getV1FilesFileKeyComponentSetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['component_sets']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyComponentSetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .component_sets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyComponentSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyComponentSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['component_sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyComponentSetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .component_sets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ComponentSetsKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.component_sets>[0]>,
) {
  return ['v1', '/v1/component_sets/{key}', toValue(params)] as const
}

export function getV1ComponentSetsKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.component_sets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.component_sets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ComponentSetsKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .component_sets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ComponentSetsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.component_sets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ComponentSetsKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.component_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ComponentSetsKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .component_sets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TeamsTeamIdStylesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.teams>['styles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/teams/{team_id}/styles', toValue(params), keyArgs] as const
}

export function getV1TeamsTeamIdStylesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.teams>['styles']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TeamsTeamIdStylesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .styles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TeamsTeamIdStyles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TeamsTeamIdStylesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['styles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TeamsTeamIdStylesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .teams(toValue(params))
          .styles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyStylesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
) {
  return ['v1', '/v1/files/{file_key}/styles', toValue(params)] as const
}

export function getV1FilesFileKeyStylesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['styles']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyStylesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .styles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyStyles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyStylesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['styles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyStylesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .styles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StylesKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.styles>[0]>,
) {
  return ['v1', '/v1/styles/{key}', toValue(params)] as const
}

export function getV1StylesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.styles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.styles>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StylesKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .styles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StylesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.styles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StylesKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.styles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StylesKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .styles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2WebhooksQueryKey(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/webhooks', keyArgs] as const
}

export function getV2WebhooksQueryOptions(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  return {
    queryKey: getV2WebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getV2WebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.webhooks.get({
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

export function getPostV2WebhooksMutationKey() {
  return ['v2', '/v2/webhooks', 'POST'] as const
}

export function getPostV2WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.webhooks.post>[0]
      options?: Parameters<typeof client.v2.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.webhooks.post>[0]
            options?: Parameters<typeof client.v2.webhooks.post>[1]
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
  const mutationDefaults = getPostV2WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
) {
  return ['v2', '/v2/webhooks/{webhook_id}', toValue(params)] as const
}

export function getV2WebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2WebhooksWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WebhooksWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhook_id}', 'PUT'] as const
}

export function getPutV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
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
  const mutationDefaults = getPutV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2TeamsTeamIdWebhooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
) {
  return ['v2', '/v2/teams/{team_id}/webhooks', toValue(params)] as const
}

export function getV2TeamsTeamIdWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.teams>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TeamsTeamIdWebhooksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .teams(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TeamsTeamIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TeamsTeamIdWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TeamsTeamIdWebhooksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .teams(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
) {
  return ['v2', '/v2/webhooks/{webhook_id}/requests', toValue(params)] as const
}

export function getV2WebhooksWebhookIdRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2WebhooksWebhookIdRequestsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .webhooks(toValue(params))
        .requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WebhooksWebhookIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WebhooksWebhookIdRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WebhooksWebhookIdRequestsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .webhooks(toValue(params))
          .requests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ActivityLogsQueryKey(
  options?: Parameters<typeof client.v1.activity_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/activity_logs', keyArgs] as const
}

export function getV1ActivityLogsQueryOptions(
  options?: Parameters<typeof client.v1.activity_logs.get>[0],
) {
  return {
    queryKey: getV1ActivityLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.activity_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ActivityLogs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.activity_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ActivityLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ActivityLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.activity_logs.get({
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

export function getPostV1DeveloperLogsMutationKey() {
  return ['v1', '/v1/developer_logs', 'POST'] as const
}

export function getPostV1DeveloperLogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.developer_logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.developer_logs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.developer_logs.post>[0]
      options?: Parameters<typeof client.v1.developer_logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeveloperLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.developer_logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DeveloperLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.developer_logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.developer_logs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.developer_logs.post>[0]
            options?: Parameters<typeof client.v1.developer_logs.post>[1]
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
  const mutationDefaults = getPostV1DeveloperLogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AiUsageDailyQueryKey(
  options: Parameters<typeof client.v1.ai_usage.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai_usage/daily', keyArgs] as const
}

export function getV1AiUsageDailyQueryOptions(
  options: Parameters<typeof client.v1.ai_usage.daily.get>[0],
) {
  return {
    queryKey: getV1AiUsageDailyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ai_usage.daily.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AiUsageDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AiUsageDailyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.ai_usage.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AiUsageDailyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ai_usage.daily.get({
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

export function getV1PaymentsQueryKey(options?: Parameters<typeof client.v1.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payments', keyArgs] as const
}

export function getV1PaymentsQueryOptions(options?: Parameters<typeof client.v1.payments.get>[0]) {
  return {
    queryKey: getV1PaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
          ReturnType<typeof getV1PaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.payments.get({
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

export function getV1FilesFileKeyVariablesLocalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
) {
  return ['v1', '/v1/files/{file_key}/variables/local', toValue(params)] as const
}

export function getV1FilesFileKeyVariablesLocalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['variables']['local']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyVariablesLocalQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .variables.local.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyVariablesLocal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyVariablesLocalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['variables']['local']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyVariablesLocalQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .variables.local.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FilesFileKeyVariablesPublishedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
) {
  return ['v1', '/v1/files/{file_key}/variables/published', toValue(params)] as const
}

export function getV1FilesFileKeyVariablesPublishedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['variables']['published']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyVariablesPublishedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .variables.published.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyVariablesPublished<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyVariablesPublishedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['variables']['published']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyVariablesPublishedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .variables.published.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1FilesFileKeyVariablesMutationKey() {
  return ['v1', '/v1/files/{file_key}/variables', 'POST'] as const
}

export function getPostV1FilesFileKeyVariablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.files>['variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.files>['variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesFileKeyVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files(toValue(params)).variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FilesFileKeyVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.files>['variables']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.files>['variables']['post']>[1]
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
  const mutationDefaults = getPostV1FilesFileKeyVariablesMutationOptions<TError, TOnMutateResult>(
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

export function getV1FilesFileKeyDevResourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['dev_resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}/dev_resources', toValue(params), keyArgs] as const
}

export function getV1FilesFileKeyDevResourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.files>['dev_resources']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FilesFileKeyDevResourcesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .dev_resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FilesFileKeyDevResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FilesFileKeyDevResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['dev_resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FilesFileKeyDevResourcesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .files(toValue(params))
          .dev_resources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1DevResourcesMutationKey() {
  return ['v1', '/v1/dev_resources', 'PUT'] as const
}

export function getPutV1DevResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dev_resources.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.dev_resources.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.dev_resources.put>[0]
      options?: Parameters<typeof client.v1.dev_resources.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DevResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.dev_resources.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DevResources<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dev_resources.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.dev_resources.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.dev_resources.put>[0]
            options?: Parameters<typeof client.v1.dev_resources.put>[1]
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
  const mutationDefaults = getPutV1DevResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DevResourcesMutationKey() {
  return ['v1', '/v1/dev_resources', 'POST'] as const
}

export function getPostV1DevResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dev_resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.dev_resources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.dev_resources.post>[0]
      options?: Parameters<typeof client.v1.dev_resources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DevResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.dev_resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DevResources<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dev_resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.dev_resources.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.dev_resources.post>[0]
            options?: Parameters<typeof client.v1.dev_resources.post>[1]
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
  const mutationDefaults = getPostV1DevResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1FilesFileKeyDevResourcesDevResourceIdMutationKey() {
  return ['v1', '/v1/files/{file_key}/dev_resources/{dev_resource_id}', 'DELETE'] as const
}

export function getDeleteV1FilesFileKeyDevResourcesDevResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['dev_resources']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FilesFileKeyDevResourcesDevResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .files(toValue(params))
        .dev_resources(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FilesFileKeyDevResourcesDevResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.files>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.files>['dev_resources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']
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
  const mutationDefaults = getDeleteV1FilesFileKeyDevResourcesDevResourceIdMutationOptions<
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

export function getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/analytics/libraries/{file_key}/component/actions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AnalyticsLibrariesFileKeyComponentActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.analytics
        .libraries(toValue(params))
        .component.actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AnalyticsLibrariesFileKeyComponentActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.analytics
          .libraries(toValue(params))
          .component.actions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/analytics/libraries/{file_key}/component/usages',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AnalyticsLibrariesFileKeyComponentUsagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.analytics
        .libraries(toValue(params))
        .component.usages.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AnalyticsLibrariesFileKeyComponentUsages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.analytics
          .libraries(toValue(params))
          .component.usages.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/analytics/libraries/{file_key}/style/actions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AnalyticsLibrariesFileKeyStyleActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.analytics
        .libraries(toValue(params))
        .style.actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AnalyticsLibrariesFileKeyStyleActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.analytics
          .libraries(toValue(params))
          .style.actions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/analytics/libraries/{file_key}/style/usages',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AnalyticsLibrariesFileKeyStyleUsagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.analytics
        .libraries(toValue(params))
        .style.usages.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AnalyticsLibrariesFileKeyStyleUsages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.analytics
          .libraries(toValue(params))
          .style.usages.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/analytics/libraries/{file_key}/variable/actions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AnalyticsLibrariesFileKeyVariableActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.analytics
        .libraries(toValue(params))
        .variable.actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AnalyticsLibrariesFileKeyVariableActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.analytics
          .libraries(toValue(params))
          .variable.actions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/analytics/libraries/{file_key}/variable/usages',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AnalyticsLibrariesFileKeyVariableUsagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.analytics
        .libraries(toValue(params))
        .variable.usages.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AnalyticsLibrariesFileKeyVariableUsages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.analytics.libraries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.analytics
          .libraries(toValue(params))
          .variable.usages.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OembedQueryKey(options: Parameters<typeof client.v1.oembed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/oembed', keyArgs] as const
}

export function getV1OembedQueryOptions(options: Parameters<typeof client.v1.oembed.get>[0]) {
  return {
    queryKey: getV1OembedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.oembed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Oembed<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oembed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OembedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.oembed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OembedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.oembed.get({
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
