import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmObjects202609ProjectsKey(
  options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/projects', keyArgs] as const
}

export function useGetCrmObjects202609Projects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09'].projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjects202609Projects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09'].projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmObjects202609ProjectsKey() {
  return ['crm', '/crm/objects/2026-09/projects', 'POST'] as const
}

export function usePostCrmObjects202609Projects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[0]
        options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[0]
            options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].projects.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609ProjectsBatchArchiveKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/archive', 'POST'] as const
}

export function usePostCrmObjects202609ProjectsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ProjectsBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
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
              (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].projects.batch.archive.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609ProjectsBatchCreateKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/create', 'POST'] as const
}

export function usePostCrmObjects202609ProjectsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ProjectsBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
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
              (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].projects.batch.create.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609ProjectsBatchReadKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/read', 'POST'] as const
}

export function usePostCrmObjects202609ProjectsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ProjectsBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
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
              (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].projects.batch.read.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609ProjectsBatchUpdateKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/update', 'POST'] as const
}

export function usePostCrmObjects202609ProjectsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ProjectsBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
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
              (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].projects.batch.update.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609ProjectsBatchUpsertKey() {
  return ['crm', '/crm/objects/2026-09/projects/batch/upsert', 'POST'] as const
}

export function usePostCrmObjects202609ProjectsBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ProjectsBatchUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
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
              (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['projects']['batch']['upsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].projects.batch.upsert.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609ProjectsMergeKey() {
  return ['crm', '/crm/objects/2026-09/projects/merge', 'POST'] as const
}

export function usePostCrmObjects202609ProjectsMerge<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ProjectsMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>[0]
        options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['merge']['post']>[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['projects']['merge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].projects.merge.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609ProjectsSearchKey() {
  return ['crm', '/crm/objects/2026-09/projects/search', 'POST'] as const
}

export function usePostCrmObjects202609ProjectsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ProjectsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.objects)['2026-09']['projects']['search']['post']>[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['projects']['search']['post']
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
              (typeof client.crm.objects)['2026-09']['projects']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['projects']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].projects.search.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmObjects202609ProjectsProjectIdKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/projects/{projectId}', params, keyArgs] as const
}

export function useGetCrmObjects202609ProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609ProjectsProjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09']
          .projects(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjects202609ProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609ProjectsProjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09']
          .projects(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmObjects202609ProjectsProjectIdKey() {
  return ['crm', '/crm/objects/2026-09/projects/{projectId}', 'DELETE'] as const
}

export function useDeleteCrmObjects202609ProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmObjects202609ProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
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
              ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09']
          .projects(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmObjects202609ProjectsProjectIdKey() {
  return ['crm', '/crm/objects/2026-09/projects/{projectId}', 'PATCH'] as const
}

export function usePatchCrmObjects202609ProjectsProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmObjects202609ProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']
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
              ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09']
          .projects(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeKey(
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

export function useGetCrmObjects202609ProjectsProjectIdAssociationsToObjectType<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeKey(
            params,
            params2,
            clientOptions,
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
              ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09']
          .projects(params)
          .associations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjects202609ProjectsProjectIdAssociationsToObjectType<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609ProjectsProjectIdAssociationsToObjectTypeKey(
            params,
            params2,
            clientOptions,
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
              ReturnType<(typeof client.crm.objects)['2026-09']['projects']>['associations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09']
          .projects(params)
          .associations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function usePutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId<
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
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'](params)(params2)
          .associations.default(params3)(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609ObjectTypeGdprDeleteKey() {
  return ['crm', '/crm/objects/2026-09/{objectType}/gdpr-delete', 'POST'] as const
}

export function usePostCrmObjects202609ObjectTypeGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609ObjectTypeGdprDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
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
              ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']>['gdpr-delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'](params)['gdpr-delete'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function usePutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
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
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'](params)(params2)
          .associations(params3)(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'DELETE',
  ] as const
}

export function useDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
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
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'](params)(params2)
          .associations(params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
