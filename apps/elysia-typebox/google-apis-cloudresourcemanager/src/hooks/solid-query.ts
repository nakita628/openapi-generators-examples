import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getV3EffectiveTagsQueryKey(
  options?: Parameters<typeof client.v3.effectiveTags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/effectiveTags', keyArgs] as const
}

export function getV3EffectiveTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.effectiveTags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3EffectiveTagsQueryKey>
  >({
    queryKey: getV3EffectiveTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.effectiveTags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3EffectiveTags<
  TData = Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3EffectiveTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.effectiveTags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3EffectiveTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV3FoldersQueryKey(options?: Parameters<typeof client.v3.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/folders', keyArgs] as const
}

export function getV3FoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3FoldersQueryKey>
  >({
    queryKey: getV3FoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3Folders<
  TData = Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3FoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.folders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3FoldersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV3FoldersMutationKey() {
  return ['v3', '/v3/folders', 'POST'] as const
}

export function getPostV3FoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.folders.post>[0]
      options?: Parameters<typeof client.v3.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3FoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.folders.post>[0]
            options?: Parameters<typeof client.v3.folders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV3FoldersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3FoldersSearchQueryKey(
  options?: Parameters<(typeof client.v3)['folders:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/folders:search', keyArgs] as const
}

export function getV3FoldersSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v3)['folders:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3FoldersSearchQueryKey>
  >({
    queryKey: getV3FoldersSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['folders:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3FoldersSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3FoldersSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['folders:search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3FoldersSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV3LiensQueryKey(options?: Parameters<typeof client.v3.liens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/liens', keyArgs] as const
}

export function getV3LiensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.liens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3LiensQueryKey>
  >({
    queryKey: getV3LiensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.liens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3Liens<
  TData = Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3LiensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.liens.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3LiensQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV3LiensMutationKey() {
  return ['v3', '/v3/liens', 'POST'] as const
}

export function getPostV3LiensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.liens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.liens.post>[0]
      options?: Parameters<typeof client.v3.liens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LiensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.liens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3Liens<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.liens.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.liens.post>[0]
            options?: Parameters<typeof client.v3.liens.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV3LiensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3OrganizationsSearchQueryKey(
  options?: Parameters<(typeof client.v3)['organizations:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/organizations:search', keyArgs] as const
}

export function getV3OrganizationsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v3)['organizations:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3OrganizationsSearchQueryKey>
  >({
    queryKey: getV3OrganizationsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['organizations:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3OrganizationsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3OrganizationsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['organizations:search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3OrganizationsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV3ProjectsQueryKey(options?: Parameters<typeof client.v3.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/projects', keyArgs] as const
}

export function getV3ProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3ProjectsQueryKey>
  >({
    queryKey: getV3ProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3ProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3ProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV3ProjectsMutationKey() {
  return ['v3', '/v3/projects', 'POST'] as const
}

export function getPostV3ProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.projects.post>[0]
      options?: Parameters<typeof client.v3.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.projects.post>[0]
            options?: Parameters<typeof client.v3.projects.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV3ProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3ProjectsSearchQueryKey(
  options?: Parameters<(typeof client.v3)['projects:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/projects:search', keyArgs] as const
}

export function getV3ProjectsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v3)['projects:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ProjectsSearchQueryKey>
  >({
    queryKey: getV3ProjectsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['projects:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3ProjectsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ProjectsSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['projects:search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3ProjectsSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV3TagBindingsQueryKey(
  options?: Parameters<typeof client.v3.tagBindings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagBindings', keyArgs] as const
}

export function getV3TagBindingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagBindings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagBindingsQueryKey>
  >({
    queryKey: getV3TagBindingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagBindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3TagBindings<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3TagBindingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagBindings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3TagBindingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV3TagBindingsMutationKey() {
  return ['v3', '/v3/tagBindings', 'POST'] as const
}

export function getPostV3TagBindingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagBindings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.tagBindings.post>[0]
      options?: Parameters<typeof client.v3.tagBindings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TagBindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.tagBindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3TagBindings<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.tagBindings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.tagBindings.post>[0]
            options?: Parameters<typeof client.v3.tagBindings.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV3TagBindingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3TagKeysQueryKey(options?: Parameters<typeof client.v3.tagKeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagKeys', keyArgs] as const
}

export function getV3TagKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagKeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagKeysQueryKey>
  >({
    queryKey: getV3TagKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagKeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3TagKeys<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3TagKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagKeys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3TagKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV3TagKeysMutationKey() {
  return ['v3', '/v3/tagKeys', 'POST'] as const
}

export function getPostV3TagKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagKeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.tagKeys.post>[0]
      options?: Parameters<typeof client.v3.tagKeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.tagKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3TagKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.tagKeys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.tagKeys.post>[0]
            options?: Parameters<typeof client.v3.tagKeys.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV3TagKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3TagKeysNamespacedQueryKey(
  options?: Parameters<typeof client.v3.tagKeys.namespaced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagKeys/namespaced', keyArgs] as const
}

export function getV3TagKeysNamespacedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagKeys.namespaced.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagKeysNamespacedQueryKey>
  >({
    queryKey: getV3TagKeysNamespacedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagKeys.namespaced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3TagKeysNamespaced<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3TagKeysNamespacedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagKeys.namespaced.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3TagKeysNamespacedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV3TagValuesQueryKey(options?: Parameters<typeof client.v3.tagValues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagValues', keyArgs] as const
}

export function getV3TagValuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagValues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagValuesQueryKey>
  >({
    queryKey: getV3TagValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagValues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3TagValues<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV3TagValuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagValues.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3TagValuesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV3TagValuesMutationKey() {
  return ['v3', '/v3/tagValues', 'POST'] as const
}

export function getPostV3TagValuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagValues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.tagValues.post>[0]
      options?: Parameters<typeof client.v3.tagValues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TagValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.tagValues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3TagValues<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.tagValues.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.tagValues.post>[0]
            options?: Parameters<typeof client.v3.tagValues.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV3TagValuesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3TagValuesNamespacedQueryKey(
  options?: Parameters<typeof client.v3.tagValues.namespaced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagValues/namespaced', keyArgs] as const
}

export function getV3TagValuesNamespacedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagValues.namespaced.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagValuesNamespacedQueryKey>
  >({
    queryKey: getV3TagValuesNamespacedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagValues.namespaced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV3TagValuesNamespaced<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3TagValuesNamespacedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagValues.namespaced.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3TagValuesNamespacedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV3NameQueryKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{name}', params] as const
}

export function getV3NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3NameQueryKey>
  >({
    queryKey: getV3NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3NameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'DELETE'] as const
}

export function getDeleteV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV3NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'PATCH'] as const
}

export function getPatchV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV3NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3ParentTagHoldsQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/tagHolds', params, keyArgs] as const
}

export function getV3ParentTagHoldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentTagHoldsQueryKey>
  >({
    queryKey: getV3ParentTagHoldsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .tagHolds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3ParentTagHolds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3ParentTagHoldsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV3ParentTagHoldsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV3ParentTagHoldsMutationKey() {
  return ['v3', '/v3/{parent}/tagHolds', 'POST'] as const
}

export function getPostV3ParentTagHoldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['tagHolds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentTagHoldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).tagHolds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3ParentTagHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v3>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3>['tagHolds']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV3ParentTagHoldsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
