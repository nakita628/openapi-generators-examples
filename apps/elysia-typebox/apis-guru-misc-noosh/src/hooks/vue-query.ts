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

export function get_11Key() {
  return ['1.1'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/fileTags',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1.1']
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .fileTags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1.1']
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .fileTags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1.1']
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get11WorkgroupsWorkgroupIdProjectsProjectIdFilesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1.1']
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']>[0]
  >,
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files/{file_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1.1']
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .files(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1.1']
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .files(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']>[0]
  >,
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1.1']
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .specs(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1.1']
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .specs(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']>[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .specs(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']>[0]
  >,
) {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/specTypes/{spec_type_id}/specTypeFields',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
    >['specTypeFields']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1.1']
        .workgroups(toValue(params))
        .specTypes(toValue(params2))
        .specTypeFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1.1']['workgroups']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1.1']
          .workgroups(toValue(params))
          .specTypes(toValue(params2))
          .specTypeFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CountriesQueryKey() {
  return ['v1', '/v1/countries'] as const
}

export function getV1CountriesQueryOptions(
  options?: Parameters<typeof client.v1.countries.get>[0],
) {
  return {
    queryKey: getV1CountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.countries.get({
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

export function getV1WorkgroupsQueryKey(options?: Parameters<typeof client.v1.workgroups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workgroups', keyArgs] as const
}

export function getV1WorkgroupsQueryOptions(
  options?: Parameters<typeof client.v1.workgroups.get>[0],
) {
  return {
    queryKey: getV1WorkgroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.workgroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Workgroups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workgroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
          ReturnType<typeof getV1WorkgroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workgroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WorkgroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.workgroups.get({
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

export function getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/automaticInvitations', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .automaticInvitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdAutomaticInvitationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .automaticInvitations.get({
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

export function getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/billingRecipients', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdBillingRecipientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .billingRecipients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdBillingRecipientsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .billingRecipients.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/buyOrders', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdBuyOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .buyOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdBuyOrdersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .buyOrders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/buyOrders/{order_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .buyOrders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .buyOrders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/clientWorkgroups', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .clientWorkgroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdClientWorkgroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .clientWorkgroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .clientWorkgroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .clientWorkgroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectCategory',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
    >['projectCategory']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .clientWorkgroups(toValue(params2))
        .projectCategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .clientWorkgroups(toValue(params2))
          .projectCategory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectHomeUserFields',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
    >['projectHomeUserFields']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .clientWorkgroups(toValue(params2))
        .projectHomeUserFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .clientWorkgroups(toValue(params2))
          .projectHomeUserFields.get({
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

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectStatus',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['projectStatus']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .clientWorkgroups(toValue(params2))
        .projectStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .clientWorkgroups(toValue(params2))
          .projectStatus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/contacts', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdContactsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdContactsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdContactsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['contacts']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/contacts/{user_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdContactsUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['contacts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .contacts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['contacts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdContactsUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .contacts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/customTaskStatus', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .customTaskStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdCustomTaskStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .customTaskStatus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/customTaskTypes', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .customTaskTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdCustomTaskTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .customTaskTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/deactivationReasons', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .deactivationReasons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdDeactivationReasonsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .deactivationReasons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/defaultTaskPriority', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .defaultTaskPriority.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdDefaultTaskPriorityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .defaultTaskPriority.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/defaultTaskStatus', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .defaultTaskStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdDefaultTaskStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .defaultTaskStatus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdDetailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/detail', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdDetailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdDetailQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .detail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdDetailQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdDetailQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .detail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>) {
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
      const { data, error } = await client.v1.workgroups(toValue(params)).detail.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/exchangeRate', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdExchangeRateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdExchangeRateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .exchangeRate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdExchangeRateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdExchangeRateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .exchangeRate.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>) {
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
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .exchangeRate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/myTimeCards', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdMyTimeCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdMyTimeCardsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .myTimeCards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdMyTimeCardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdMyTimeCardsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .myTimeCards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/myTimeCards/{timeCard_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .myTimeCards(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .myTimeCards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProductTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/productTypes', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdProductTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdProductTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .productTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProductTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdProductTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .productTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/productTypesOfSpecTypes', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .productTypesOfSpecTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .productTypesOfSpecTypes.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>) {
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
        .workgroups(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>) {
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
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .profileImage.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectCategory', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdProjectCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectCategoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projectCategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectCategoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectCategoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projectCategory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectHomeUserFields', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projectHomeUserFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projectHomeUserFields.get({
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

export function getV1WorkgroupsWorkgroupIdProjectStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectStatus', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdProjectStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projectStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projectStatus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>) {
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
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .buyOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .buyOrders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders/{order_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .buyOrders(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .buyOrders(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']>[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .buyOrders(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .estimates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .estimates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates/{estimate_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .estimates(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .estimates(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/orders/{order_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .invoices.orders(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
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
                    ReturnType<typeof client.v1.workgroups>['projects']
                  >['invoices']['orders']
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
                    ReturnType<typeof client.v1.workgroups>['projects']
                  >['invoices']['orders']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .invoices.orders(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/{invoice_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .invoices(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .invoices(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/{invoice_id}/files',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
    >['files']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .invoices(toValue(params3))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .invoices(toValue(params3))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/memberroles/{user_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .memberroles(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .memberroles(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/orders/{order_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .orders(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .orders(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .quotes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes/{quote_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .quotes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .quotes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .quotes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .rfes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .rfes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes/{rfe_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .rfes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .rfes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfqs',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .rfqs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .rfqs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfqs/{rfq_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .rfqs(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .rfqs(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .sellOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .sellOrders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders/{order_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .sellOrders(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .sellOrders(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']>[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .sellOrders(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .shipments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .shipments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments/{shipment_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .shipments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .shipments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
      >['locations']
    >[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .shipments(toValue(params3))
        .locations(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
      >['locations']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .specs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .specs(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .specs(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .specs(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks/{task_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .tasks(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .tasks(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/teamMembersOfClientProject',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.workgroups>['projects']
    >['teamMembersOfClientProject']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .teamMembersOfClientProject.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .teamMembersOfClientProject.get({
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

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .teammembers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.workgroups>['projects']
                >['teammembers']['get']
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
                  ReturnType<typeof client.v1.workgroups>['projects']
                >['teammembers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .projects(toValue(params2))
          .teammembers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.workgroups>['projects']
                >['teammembers']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']>[0]
  >,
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
        .workgroups(toValue(params))
        .projects(toValue(params2))
        .teammembers(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/quoteStates', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdQuoteStatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdQuoteStatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .quoteStates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdQuoteStatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdQuoteStatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .quoteStates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workgroups/{workgroup_id}/quotes', toValue(params), keyArgs] as const
}

export function getV1WorkgroupsWorkgroupIdQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdQuotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdQuotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdQuotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .quotes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/receivedTimeCards', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .receivedTimeCards.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdReceivedTimeCardsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .receivedTimeCards.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/receivedTimeCards/{timeCard_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .receivedTimeCards(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .receivedTimeCards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSellOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/sellOrders', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdSellOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdSellOrdersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .sellOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdSellOrdersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdSellOrdersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .sellOrders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/sellOrders/{order_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .sellOrders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdSellOrdersOrderIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .sellOrders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/specTemplates', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdSpecTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .specTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdSpecTemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .specTemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/specTemplates/{spec_template_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .specTemplates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .specTemplates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['specTypes']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/specTypes/{spec_type_id}/specTypeFields',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['specTypes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .specTypes(toValue(params2))
        .specTypeFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['specTypes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .specTypes(toValue(params2))
          .specTypeFields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/supplierWorkgroups', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .supplierWorkgroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdSupplierWorkgroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .supplierWorkgroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/supplierWorkgroups/{bu_supplier_workgroup_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .supplierWorkgroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .supplierWorkgroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTaskTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/taskTypes', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdTaskTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdTaskTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .taskTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdTaskTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdTaskTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .taskTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/tasks', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdTasksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdTasksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdTasksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['tasks']>[0]>,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/tasks/{task_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['tasks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .tasks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.workgroups>['tasks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdTasksTaskIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .tasks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/teamTemplates', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdTeamTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .teamTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdTeamTemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .teamTemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/teamTemplates/{team_template_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .teamTemplates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .teamTemplates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/workgroupMembers', toValue(params)] as const
}

export function getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .workgroupMembers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1WorkgroupsWorkgroupIdWorkgroupMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .workgroupMembers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>[0]
  >,
) {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/workgroupMembers/{user_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .workgroups(toValue(params))
        .workgroupMembers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.workgroups>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .workgroups(toValue(params))
          .workgroupMembers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
