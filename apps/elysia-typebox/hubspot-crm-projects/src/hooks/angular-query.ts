import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmObjects202609ProjectsQueryKey(
  options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/projects', keyArgs] as const
}

export function getCrmObjects202609ProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609ProjectsQueryKey>
  >({
    queryKey: getCrmObjects202609ProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCrmObjects202609Projects<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609ProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCrmObjects202609ProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCrmObjects202609ProjectsMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects', 'POST'] as const
}

export function getPostCrmObjects202609ProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609Projects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[0]
          options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ProjectsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCrmObjects202609ProjectsBatchArchiveMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/archive', 'POST'] as const
}

export function getPostCrmObjects202609ProjectsBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ProjectsBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609ProjectsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ProjectsBatchArchiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCrmObjects202609ProjectsBatchCreateMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/create', 'POST'] as const
}

export function getPostCrmObjects202609ProjectsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ProjectsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609ProjectsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ProjectsBatchCreateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCrmObjects202609ProjectsBatchReadMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/read', 'POST'] as const
}

export function getPostCrmObjects202609ProjectsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ProjectsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609ProjectsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ProjectsBatchReadMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCrmObjects202609ProjectsBatchUpdateMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/update', 'POST'] as const
}

export function getPostCrmObjects202609ProjectsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ProjectsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609ProjectsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ProjectsBatchUpdateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCrmObjects202609ProjectsBatchUpsertMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/upsert', 'POST'] as const
}

export function getPostCrmObjects202609ProjectsBatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ProjectsBatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.batch.upsert.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609ProjectsBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ProjectsBatchUpsertMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCrmObjects202609ProjectsMergeMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/merge', 'POST'] as const
}

export function getPostCrmObjects202609ProjectsMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ProjectsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609ProjectsMerge<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['merge']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ProjectsMergeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCrmObjects202609ProjectsSearchMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/search', 'POST'] as const
}

export function getPostCrmObjects202609ProjectsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ProjectsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'].projects.search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609ProjectsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>[0]
          options?: Parameters<
            (typeof client.crm.objects)['2026-09']['projects']['search']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ProjectsSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCrmObjects202609ProjectsProjectIdQueryKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/projects/{projectId}', params, keyArgs] as const
}

export function getCrmObjects202609ProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609ProjectsProjectIdQueryKey>
  >({
    queryKey: getCrmObjects202609ProjectsProjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCrmObjects202609ProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609ProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmObjects202609ProjectsProjectIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteCrmObjects202609ProjectsProjectIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/{projectId}', 'DELETE'] as const
}

export function getDeleteCrmObjects202609ProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmObjects202609ProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .projects(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCrmObjects202609ProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmObjects202609ProjectsProjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchCrmObjects202609ProjectsProjectIdMutationKey() {
  return ['crm', '/crm/objects/2026-09/projects/{projectId}', 'PATCH'] as const
}

export function getPatchCrmObjects202609ProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmObjects202609ProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .projects(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchCrmObjects202609ProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmObjects202609ProjectsProjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeQueryKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/objects/2026-09/projects/{projectId}/associations/{toObjectType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeQueryKey>
  >({
    queryKey: getCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.objects['2026-09']
        .projects(params)
        .associations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCrmObjects202609ProjectsProjectIdAssociationsToObjectType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']>
              >['associations']['default']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations.default(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm.objects)['2026-09']>
                  >['associations']['default']
                >
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']>
                >['associations']['default']
              >
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']>
                >['associations']['default']
              >
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCrmObjects202609ObjectTypeGdprDeleteMutationKey() {
  return ['crm', '/crm/objects/2026-09/{objectType}/gdpr-delete', 'POST'] as const
}

export function getPostCrmObjects202609ObjectTypeGdprDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.objects)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmObjects202609ObjectTypeGdprDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)['gdpr-delete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostCrmObjects202609ObjectTypeGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmObjects202609ObjectTypeGdprDeleteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'DELETE',
  ] as const
}

export function getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.objects['2026-09'](params)(params2)
        .associations(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: () => Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
