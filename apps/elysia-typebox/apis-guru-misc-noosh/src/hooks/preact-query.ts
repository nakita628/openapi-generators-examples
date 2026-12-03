import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function get_11Key() {
  return ['1.1'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/fileTags',
    params,
    params2,
  ] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['1.1']['workgroups']>['projects']
          >['fileTags']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey>
  >({
    queryKey: get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1.1']
        .workgroups(params)
        .projects(params2)
        .fileTags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use11WorkgroupsWorkgroupIdProjectsProjectIdFileTags<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['1.1']['workgroups']>['projects']
              >['fileTags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense11WorkgroupsWorkgroupIdProjectsProjectIdFileTags<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['1.1']['workgroups']>['projects']
              >['fileTags']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files',
    params,
    params2,
  ] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey>
  >({
    queryKey: get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1.1']
        .workgroups(params)
        .projects(params2)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use11WorkgroupsWorkgroupIdProjectsProjectIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['1.1']['workgroups']>['projects']
              >['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense11WorkgroupsWorkgroupIdProjectsProjectIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['1.1']['workgroups']>['projects']
              >['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost11WorkgroupsWorkgroupIdProjectsProjectIdFilesMutationKey() {
  return ['1.1', '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files', 'POST'] as const
}

export function getPost11WorkgroupsWorkgroupIdProjectsProjectIdFilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost11WorkgroupsWorkgroupIdProjectsProjectIdFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.1']
        .workgroups(params)
        .projects(params2)
        .files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost11WorkgroupsWorkgroupIdProjectsProjectIdFiles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['1.1']['workgroups']>['projects']
              >['files']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['1.1']['workgroups']>['projects']
            >['files']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['1.1']['workgroups']>['projects']
            >['files']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost11WorkgroupsWorkgroupIdProjectsProjectIdFilesMutationOptions<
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

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryKey(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
  >[0],
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files/{file_id}',
    params,
    params2,
    params3,
  ] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryKey>
  >({
    queryKey: get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1.1']
        .workgroups(params)
        .projects(params2)
        .files(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
  >[0],
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    params,
    params2,
    params3,
  ] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey>
  >({
    queryKey: get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1.1']
        .workgroups(params)
        .projects(params2)
        .specs(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdMutationKey() {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    'PUT',
  ] as const
}

export function getPut11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.1']
        .workgroups(params)
        .projects(params2)
        .specs(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdMutationOptions<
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

export function getPost11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersMutationKey() {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
    'POST',
  ] as const
}

export function getPost11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['projects']
        >['teammembers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['1.1']['workgroups']>['projects']
          >['teammembers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['projects']
        >['teammembers']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['projects']
        >['teammembers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.1']
        .workgroups(params)
        .projects(params2)
        .teammembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost11WorkgroupsWorkgroupIdProjectsProjectIdTeammembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['projects']
        >['teammembers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['1.1']['workgroups']>['projects']
              >['teammembers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['1.1']['workgroups']>['projects']
            >['teammembers']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['1.1']['workgroups']>['projects']
            >['teammembers']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPost11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersMutationOptions<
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

export function get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']>[0],
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/specTypes/{spec_type_id}/specTypeFields',
    params,
    params2,
  ] as const
}

export function get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
        >['specTypeFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
        >['specTypeFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
    >['specTypeFields']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
          >['specTypeFields']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey>
  >({
    queryKey: get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1.1']
        .workgroups(params)
        .specTypes(params2)
        .specTypeFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
        >['specTypeFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
        >['specTypeFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
              >['specTypeFields']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
      >['specTypeFields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
        >['specTypeFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
        >['specTypeFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
              >['specTypeFields']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
      >['specTypeFields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CountriesQueryKey() {
  return ['v1', '/v1/countries'] as const
}

export function getV1CountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CountriesQueryKey>
  >({
    queryKey: getV1CountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1WorkgroupsQueryKey(options?: Parameters<typeof client.v1.workgroups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workgroups', keyArgs] as const
}

export function getV1WorkgroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workgroups.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.workgroups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsQueryKey>
  >({
    queryKey: getV1WorkgroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workgroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Workgroups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workgroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workgroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkgroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Workgroups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workgroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workgroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkgroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/automaticInvitations', params] as const
}

export function getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .automaticInvitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdAutomaticInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdAutomaticInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/billingRecipients', params] as const
}

export function getV1WorkgroupsWorkgroupIdBillingRecipientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .billingRecipients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdBillingRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdBillingRecipientsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdBillingRecipients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdBillingRecipientsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/buyOrders', params] as const
}

export function getV1WorkgroupsWorkgroupIdBuyOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .buyOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdBuyOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdBuyOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdBuyOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdBuyOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/buyOrders/{order_id}', params, params2] as const
}

export function getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .buyOrders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdBuyOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdBuyOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/clientWorkgroups', params] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .clientWorkgroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdClientWorkgroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdClientWorkgroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .clientWorkgroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectCategory',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectCategory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectCategory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
    >['projectCategory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
          >['projectCategory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey
    >
  >({
    queryKey: getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .clientWorkgroups(params2)
        .projectCategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectCategory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectCategory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
              >['projectCategory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectCategory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectCategory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectCategory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
              >['projectCategory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectCategory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectHomeUserFields',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectHomeUserFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectHomeUserFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
    >['projectHomeUserFields']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
          >['projectHomeUserFields']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey
    >
  >({
    queryKey:
      getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .clientWorkgroups(params2)
        .projectHomeUserFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectHomeUserFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectHomeUserFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
              >['projectHomeUserFields']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectHomeUserFields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectHomeUserFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectHomeUserFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
              >['projectHomeUserFields']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectHomeUserFields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectStatus',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectStatus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectStatus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['projectStatus']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
          >['projectStatus']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey
    >
  >({
    queryKey: getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .clientWorkgroups(params2)
        .projectStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectStatus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectStatus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
              >['projectStatus']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectStatus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectStatus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
        >['projectStatus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
              >['projectStatus']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectStatus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdContactsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/contacts', params] as const
}

export function getV1WorkgroupsWorkgroupIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdContactsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdContactsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/contacts/{user_id}', params, params2] as const
}

export function getV1WorkgroupsWorkgroupIdContactsUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .contacts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdContactsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdContactsUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdContactsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdContactsUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/customTaskStatus', params] as const
}

export function getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .customTaskStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdCustomTaskStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdCustomTaskStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/customTaskTypes', params] as const
}

export function getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .customTaskTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdCustomTaskTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdCustomTaskTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/deactivationReasons', params] as const
}

export function getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .deactivationReasons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdDeactivationReasons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdDeactivationReasons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/defaultTaskPriority', params] as const
}

export function getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .defaultTaskPriority.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdDefaultTaskPriority<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdDefaultTaskPriority<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/defaultTaskStatus', params] as const
}

export function getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .defaultTaskStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdDefaultTaskStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdDefaultTaskStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdDetailQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/detail', params] as const
}

export function getV1WorkgroupsWorkgroupIdDetailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdDetailQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdDetailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .detail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdDetail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdDetailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdDetail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdDetailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkgroupsWorkgroupIdDetailMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/detail', 'PUT'] as const
}

export function getPutV1WorkgroupsWorkgroupIdDetailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workgroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkgroupsWorkgroupIdDetailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workgroups(params).detail.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkgroupsWorkgroupIdDetail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WorkgroupsWorkgroupIdDetailMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdExchangeRateQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/exchangeRate', params] as const
}

export function getV1WorkgroupsWorkgroupIdExchangeRateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdExchangeRateQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdExchangeRateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .exchangeRate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdExchangeRate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdExchangeRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdExchangeRateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdExchangeRate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdExchangeRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdExchangeRateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdExchangeRateMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/exchangeRate', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdExchangeRateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workgroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdExchangeRateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workgroups(params).exchangeRate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdExchangeRate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdExchangeRateMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdMyTimeCardsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/myTimeCards', params] as const
}

export function getV1WorkgroupsWorkgroupIdMyTimeCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdMyTimeCardsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdMyTimeCardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .myTimeCards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdMyTimeCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdMyTimeCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdMyTimeCardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdMyTimeCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdMyTimeCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdMyTimeCardsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/myTimeCards/{timeCard_id}', params, params2] as const
}

export function getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .myTimeCards(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProductTypesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/productTypes', params] as const
}

export function getV1WorkgroupsWorkgroupIdProductTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProductTypesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProductTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .productTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProductTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProductTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProductTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProductTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProductTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProductTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/productTypesOfSpecTypes', params] as const
}

export function getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .productTypesOfSpecTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/productTypesOfSpecTypes', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workgroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .productTypesOfSpecTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesMutationOptions<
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

export function getPostV1WorkgroupsWorkgroupIdProfileImageMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/profileImage', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProfileImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workgroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProfileImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workgroups(params).profileImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProfileImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProfileImageMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectCategoryQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectCategory', params] as const
}

export function getV1WorkgroupsWorkgroupIdProjectCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectCategoryQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectCategoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projectCategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectCategoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectCategoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectHomeUserFields', params] as const
}

export function getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projectHomeUserFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectHomeUserFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectHomeUserFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectStatusQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectStatus', params] as const
}

export function getV1WorkgroupsWorkgroupIdProjectStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectStatusQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projectStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects', params] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProjectsMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workgroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workgroups(params).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProjectsMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}', params, params2] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}', 'PUT'] as const
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkgroupsWorkgroupIdProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkgroupsWorkgroupIdProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WorkgroupsWorkgroupIdProjectsProjectIdMutationOptions<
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

export function getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}', 'DELETE'] as const
}

export function getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WorkgroupsWorkgroupIdProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdMutationOptions<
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

export function getPatchV1WorkgroupsWorkgroupIdProjectsProjectIdMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}', 'PATCH'] as const
}

export function getPatchV1WorkgroupsWorkgroupIdProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1WorkgroupsWorkgroupIdProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1WorkgroupsWorkgroupIdProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1WorkgroupsWorkgroupIdProjectsProjectIdMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .buyOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .buyOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
  >[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders/{order_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .buyOrders(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdMutationKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders/{order_id}',
    'PUT',
  ] as const
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .buyOrders(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdMutationOptions<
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

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/children', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .children.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdChildren<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .estimates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .estimates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
  >[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates/{estimate_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .estimates(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
  >[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/orders/{order_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .invoices.orders(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.workgroups>['projects']
                >['invoices']['orders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.workgroups>['projects']
                >['invoices']['orders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
  >[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/{invoice_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .invoices(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
  >[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/{invoice_id}/files',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
    >['files']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
          >['files']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .invoices(params3)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
              >['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
      >['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
        >['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
              >['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
      >['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
  >[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/memberroles/{user_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .memberroles(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/orders/{order_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .orders(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes/{quote_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .quotes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdMutationKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes/{quote_id}',
    'PUT',
  ] as const
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .quotes(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .rfes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdRfes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdRfes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdRfesMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdRfesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsProjectIdRfesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .rfes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdRfes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProjectsProjectIdRfesMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes/{rfe_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .rfes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfqs',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .rfqs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfqs/{rfq_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .rfqs(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .sellOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
  >[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders/{order_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .sellOrders(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdMutationKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders/{order_id}',
    'PUT',
  ] as const
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .sellOrders(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .shipments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdShipments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdShipments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .shipments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdShipments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
  >[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments/{shipment_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .shipments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdMutationKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments/{shipment_id}/locations/{location_id}',
    'PUT',
  ] as const
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
          >['locations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
    >['locations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
            >['locations']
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
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
          >['locations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
          >['locations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .shipments(params3)
        .locations(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
          >['locations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
    >['locations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
                >['locations']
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
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
              >['locations']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
              >['locations']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .specs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .specs(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdMutationKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    'PUT',
  ] as const
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .specs(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdTasks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdTasks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTasksMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTasksMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks/{task_id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .tasks(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/teamMembersOfClientProject',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['projects']
        >['teamMembersOfClientProject']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['projects']
        >['teamMembersOfClientProject']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.workgroups>['projects']
    >['teamMembersOfClientProject']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.workgroups>['projects']
          >['teamMembersOfClientProject']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .teamMembersOfClientProject.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['projects']
        >['teamMembersOfClientProject']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['projects']
        >['teamMembersOfClientProject']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['projects']
              >['teamMembersOfClientProject']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['projects']
      >['teamMembersOfClientProject']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['projects']
        >['teamMembersOfClientProject']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.workgroups>['projects']
        >['teamMembersOfClientProject']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['projects']
              >['teamMembersOfClientProject']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['projects']
      >['teamMembersOfClientProject']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .teammembers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersMutationKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers', 'POST'] as const
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .teammembers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersMutationOptions<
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

export function getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdMutationKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers/{teammember_id}',
    'DELETE',
  ] as const
}

export function getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .projects(params2)
        .teammembers(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdMutationOptions<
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

export function getV1WorkgroupsWorkgroupIdQuoteStatesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/quoteStates', params] as const
}

export function getV1WorkgroupsWorkgroupIdQuoteStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdQuoteStatesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdQuoteStatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .quoteStates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdQuoteStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdQuoteStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdQuoteStatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdQuoteStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdQuoteStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdQuoteStatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdQuotesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workgroups/{workgroup_id}/quotes', params, keyArgs] as const
}

export function getV1WorkgroupsWorkgroupIdQuotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdQuotesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdQuotesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdQuotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdQuotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdQuotesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/receivedTimeCards', params] as const
}

export function getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .receivedTimeCards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdReceivedTimeCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdReceivedTimeCards<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/receivedTimeCards/{timeCard_id}',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .receivedTimeCards(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSellOrdersQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/sellOrders', params] as const
}

export function getV1WorkgroupsWorkgroupIdSellOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdSellOrdersQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdSellOrdersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .sellOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdSellOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSellOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSellOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdSellOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSellOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSellOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/sellOrders/{order_id}', params, params2] as const
}

export function getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .sellOrders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdSellOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdSellOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/specTemplates', params] as const
}

export function getV1WorkgroupsWorkgroupIdSpecTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .specTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdSpecTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSpecTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdSpecTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSpecTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/specTemplates/{spec_template_id}',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .specTemplates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['specTypes']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/specTypes/{spec_type_id}/specTypeFields',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['specTypes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .specTypes(params2)
        .specTypeFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['specTypes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['specTypes']
              >['specTypeFields']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['specTypes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.workgroups>['specTypes']
              >['specTypeFields']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/supplierWorkgroups', params] as const
}

export function getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .supplierWorkgroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdSupplierWorkgroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdSupplierWorkgroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/supplierWorkgroups/{bu_supplier_workgroup_id}',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .supplierWorkgroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTaskTypesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/taskTypes', params] as const
}

export function getV1WorkgroupsWorkgroupIdTaskTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdTaskTypesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdTaskTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .taskTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdTaskTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTaskTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTaskTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdTaskTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTaskTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTaskTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTasksQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/tasks', params] as const
}

export function getV1WorkgroupsWorkgroupIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdTasksQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/tasks/{task_id}', params, params2] as const
}

export function getV1WorkgroupsWorkgroupIdTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .tasks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTasksTaskIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTasksTaskIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/teamTemplates', params] as const
}

export function getV1WorkgroupsWorkgroupIdTeamTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .teamTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdTeamTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTeamTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdTeamTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTeamTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/teamTemplates/{team_template_id}',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .teamTemplates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/workgroupMembers', params] as const
}

export function getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .workgroupMembers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdWorkgroupMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdWorkgroupMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>[0],
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/workgroupMembers/{user_id}',
    params,
    params2,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey>
  >({
    queryKey: getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workgroups(params)
        .workgroupMembers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkgroupsWorkgroupIdWorkgroupMembersUserId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkgroupsWorkgroupIdWorkgroupMembersUserId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
