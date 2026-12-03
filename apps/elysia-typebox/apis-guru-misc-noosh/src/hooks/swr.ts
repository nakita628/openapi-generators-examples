import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_11Key() {
  return ['1.1'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getGet11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsKey(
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

export function useGet11WorkgroupsWorkgroupIdProjectsProjectIdFileTags<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .fileTags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet11WorkgroupsWorkgroupIdProjectsProjectIdFileTags<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['fileTags']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .fileTags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet11WorkgroupsWorkgroupIdProjectsProjectIdFilesKey(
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

export function useGet11WorkgroupsWorkgroupIdProjectsProjectIdFiles<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdProjectsProjectIdFilesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet11WorkgroupsWorkgroupIdProjectsProjectIdFiles<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdProjectsProjectIdFilesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost11WorkgroupsWorkgroupIdProjectsProjectIdFilesKey() {
  return ['1.1', '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files', 'POST'] as const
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
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost11WorkgroupsWorkgroupIdProjectsProjectIdFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdKey(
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

export function useGet11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .files(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['files']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .files(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey(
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

export function useGet11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .specs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .specs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey() {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>['specs']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .specs(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersKey() {
  return [
    '1.1',
    '/1.1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['1.1']['workgroups']>[0],
  params2: Parameters<ReturnType<(typeof client)['1.1']['workgroups']>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .projects(params2)
          .teammembers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsKey(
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

export function useGet11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
      >['specTypeFields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .specTypes(params2)
          .specTypeFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['1.1']['workgroups']>['specTypes']
      >['specTypeFields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1.1']
          .workgroups(params)
          .specTypes(params2)
          .specTypeFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CountriesKey() {
  return ['v1', '/v1/countries'] as const
}

export function useGetV1Countries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1CountriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Countries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1CountriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsKey(options?: Parameters<typeof client.v1.workgroups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workgroups', keyArgs] as const
}

export function useGetV1Workgroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workgroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workgroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Workgroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workgroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workgroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.workgroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdAutomaticInvitationsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/automaticInvitations', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdAutomaticInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdAutomaticInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .automaticInvitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdAutomaticInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdAutomaticInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['automaticInvitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .automaticInvitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdBillingRecipientsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/billingRecipients', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdBillingRecipients<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdBillingRecipientsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .billingRecipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdBillingRecipients<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdBillingRecipientsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['billingRecipients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .billingRecipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdBuyOrdersKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/buyOrders', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdBuyOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdBuyOrdersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).buyOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdBuyOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdBuyOrdersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).buyOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdBuyOrdersOrderIdKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['buyOrders']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/buyOrders/{order_id}', params, params2] as const
}

export function useGetV1WorkgroupsWorkgroupIdBuyOrdersOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdBuyOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .buyOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdBuyOrdersOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdBuyOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['buyOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .buyOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdClientWorkgroupsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/clientWorkgroups', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdClientWorkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdClientWorkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['clientWorkgroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryKey(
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

export function useGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectCategory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups(params2)
          .projectCategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectCategory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups(params2)
          .projectCategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsKey(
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

export function useGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectHomeUserFields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups(params2)
          .projectHomeUserFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectHomeUserFields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups(params2)
          .projectHomeUserFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusKey(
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

export function useGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectStatus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups(params2)
          .projectStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['clientWorkgroups']
      >['projectStatus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .clientWorkgroups(params2)
          .projectStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdContactsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/contacts', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdContactsUserIdKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['contacts']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/contacts/{user_id}', params, params2] as const
}

export function useGetV1WorkgroupsWorkgroupIdContactsUserId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdContactsUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdContactsUserId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdContactsUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['contacts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdCustomTaskStatusKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/customTaskStatus', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdCustomTaskStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdCustomTaskStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .customTaskStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdCustomTaskStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdCustomTaskStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .customTaskStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdCustomTaskTypesKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/customTaskTypes', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdCustomTaskTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdCustomTaskTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .customTaskTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdCustomTaskTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdCustomTaskTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['customTaskTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .customTaskTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdDeactivationReasonsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/deactivationReasons', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdDeactivationReasons<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdDeactivationReasonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .deactivationReasons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdDeactivationReasons<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdDeactivationReasonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['deactivationReasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .deactivationReasons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdDefaultTaskPriorityKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/defaultTaskPriority', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdDefaultTaskPriority<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdDefaultTaskPriorityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .defaultTaskPriority.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdDefaultTaskPriority<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdDefaultTaskPriorityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskPriority']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .defaultTaskPriority.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdDefaultTaskStatusKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/defaultTaskStatus', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdDefaultTaskStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdDefaultTaskStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .defaultTaskStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdDefaultTaskStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdDefaultTaskStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['defaultTaskStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .defaultTaskStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdDetailKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/detail', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdDetail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdDetailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).detail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdDetail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdDetailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).detail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkgroupsWorkgroupIdDetailKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/detail', 'PUT'] as const
}

export function usePutV1WorkgroupsWorkgroupIdDetail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkgroupsWorkgroupIdDetailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['detail']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workgroups>['detail']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workgroups(params).detail.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdExchangeRateKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/exchangeRate', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdExchangeRate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdExchangeRateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).exchangeRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdExchangeRate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdExchangeRateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).exchangeRate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdExchangeRateKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/exchangeRate', 'POST'] as const
}

export function usePostV1WorkgroupsWorkgroupIdExchangeRate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdExchangeRateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workgroups>['exchangeRate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .exchangeRate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdMyTimeCardsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/myTimeCards', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdMyTimeCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdMyTimeCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).myTimeCards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdMyTimeCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdMyTimeCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).myTimeCards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['myTimeCards']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/myTimeCards/{timeCard_id}', params, params2] as const
}

export function useGetV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .myTimeCards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['myTimeCards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .myTimeCards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProductTypesKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/productTypes', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdProductTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProductTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).productTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProductTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProductTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['productTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).productTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/productTypesOfSpecTypes', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .productTypesOfSpecTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .productTypesOfSpecTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/productTypesOfSpecTypes', 'POST'] as const
}

export function usePostV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workgroups>['productTypesOfSpecTypes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .productTypesOfSpecTypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProfileImageKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/profileImage', 'POST'] as const
}

export function usePostV1WorkgroupsWorkgroupIdProfileImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProfileImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workgroups>['profileImage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .profileImage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectCategoryKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectCategory', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdProjectCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectCategoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projectCategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectCategoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projectCategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectHomeUserFieldsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectHomeUserFields', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdProjectHomeUserFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectHomeUserFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projectHomeUserFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectHomeUserFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectHomeUserFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projectHomeUserFields']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projectHomeUserFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectStatusKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projectStatus', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdProjectStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).projectStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projectStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).projectStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects', 'POST'] as const
}

export function usePostV1WorkgroupsWorkgroupIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workgroups>['projects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}', params, params2] as const
}

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}', 'PUT'] as const
}

export function usePutV1WorkgroupsWorkgroupIdProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkgroupsWorkgroupIdProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}', 'DELETE'] as const
}

export function useDeleteV1WorkgroupsWorkgroupIdProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1WorkgroupsWorkgroupIdProjectsProjectIdKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}', 'PATCH'] as const
}

export function usePatchV1WorkgroupsWorkgroupIdProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1WorkgroupsWorkgroupIdProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .buyOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .buyOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .buyOrders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .buyOrders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .buyOrders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders/{order_id}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['buyOrders']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .buyOrders(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/children', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['children']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .children.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .estimates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .estimates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .estimates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .estimates(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['estimates']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .estimates(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .invoices.orders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']['orders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .invoices.orders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .invoices(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .invoices(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
      >['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .invoices(params3)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['invoices']
      >['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .invoices(params3)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .memberroles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['memberroles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .memberroles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .orders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['orders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .orders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .quotes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .quotes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes/{quote_id}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['quotes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .quotes(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfesKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdRfesKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes', 'POST'] as const
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdRfes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsProjectIdRfesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfqs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfqs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfqs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['rfqs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .rfqs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .sellOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .sellOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .sellOrders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .sellOrders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders/{order_id}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['sellOrders']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .sellOrders(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipments<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .shipments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipments<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .shipments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .shipments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .shipments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['shipments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .shipments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments/{shipment_id}/locations/{location_id}',
    'PUT',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .shipments(params3)
          .locations(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .specs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .specs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs', 'POST'] as const
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .specs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .specs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .specs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['specs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .specs(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasksKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasks<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasks<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTasksKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks', 'POST'] as const
}

export function usePostV1WorkgroupsWorkgroupIdProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .tasks(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['tasks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .tasks(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['projects']
      >['teamMembersOfClientProject']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .teamMembersOfClientProject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.workgroups>['projects']
      >['teamMembersOfClientProject']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .teamMembersOfClientProject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersKey(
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

export function useGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .teammembers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .teammembers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersKey() {
  return ['v1', '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .teammembers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdKey() {
  return [
    'v1',
    '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers/{teammember_id}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.workgroups>['projects']>['teammembers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workgroups(params)
          .projects(params2)
          .teammembers(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdQuoteStatesKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/quoteStates', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdQuoteStates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdQuoteStatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).quoteStates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdQuoteStates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdQuoteStatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quoteStates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).quoteStates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdQuotesKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workgroups/{workgroup_id}/quotes', params, keyArgs] as const
}

export function useGetV1WorkgroupsWorkgroupIdQuotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdQuotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdQuotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['quotes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdQuotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['quotes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdReceivedTimeCardsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/receivedTimeCards', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdReceivedTimeCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdReceivedTimeCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .receivedTimeCards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdReceivedTimeCards<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdReceivedTimeCardsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .receivedTimeCards.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .receivedTimeCards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['receivedTimeCards']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .receivedTimeCards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdSellOrdersKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/sellOrders', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdSellOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSellOrdersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).sellOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdSellOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSellOrdersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).sellOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdSellOrdersOrderIdKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['sellOrders']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/sellOrders/{order_id}', params, params2] as const
}

export function useGetV1WorkgroupsWorkgroupIdSellOrdersOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSellOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .sellOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdSellOrdersOrderId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSellOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['sellOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .sellOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdSpecTemplatesKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/specTemplates', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdSpecTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSpecTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).specTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdSpecTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSpecTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).specTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .specTemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['specTemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .specTemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsKey(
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

export function useGetV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .specTypes(params2)
          .specTypeFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['specTypes']>['specTypeFields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .specTypes(params2)
          .specTypeFields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdSupplierWorkgroupsKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/supplierWorkgroups', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdSupplierWorkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSupplierWorkgroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .supplierWorkgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdSupplierWorkgroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSupplierWorkgroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .supplierWorkgroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .supplierWorkgroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.workgroups>['supplierWorkgroups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .supplierWorkgroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdTaskTypesKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/taskTypes', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdTaskTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTaskTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).taskTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdTaskTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTaskTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['taskTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).taskTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdTasksKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/tasks', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTasksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTasksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdTasksTaskIdKey(
  params: Parameters<typeof client.v1.workgroups>[0],
  params2: Parameters<ReturnType<typeof client.v1.workgroups>['tasks']>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/tasks/{task_id}', params, params2] as const
}

export function useGetV1WorkgroupsWorkgroupIdTasksTaskId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTasksTaskIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).tasks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdTasksTaskId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTasksTaskIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).tasks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdTeamTemplatesKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/teamTemplates', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdTeamTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTeamTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).teamTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdTeamTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTeamTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workgroups(params).teamTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .teamTemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['teamTemplates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .teamTemplates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdWorkgroupMembersKey(
  params: Parameters<typeof client.v1.workgroups>[0],
) {
  return ['v1', '/v1/workgroups/{workgroup_id}/workgroupMembers', params] as const
}

export function useGetV1WorkgroupsWorkgroupIdWorkgroupMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdWorkgroupMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .workgroupMembers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdWorkgroupMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workgroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdWorkgroupMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .workgroupMembers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdKey(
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

export function useGetV1WorkgroupsWorkgroupIdWorkgroupMembersUserId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .workgroupMembers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkgroupsWorkgroupIdWorkgroupMembersUserId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.workgroups>['workgroupMembers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .workgroups(params)
          .workgroupMembers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
