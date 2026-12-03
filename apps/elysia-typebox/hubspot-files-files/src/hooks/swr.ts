import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getFilesKey() {
  return ['files'] as const
}

export function getPostFiles202609FilesKey() {
  return ['files', '/files/2026-09/files', 'POST'] as const
}

export function usePostFiles202609Files<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.files)['2026-09']['files']['post']>[0]
      options?: Parameters<(typeof client.files)['2026-09']['files']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFiles202609FilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.files)['2026-09']['files']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.files)['2026-09']['files']['post']>[0]
        options?: Parameters<(typeof client.files)['2026-09']['files']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.files)['2026-09']['files']['post']>[0]
            options?: Parameters<(typeof client.files)['2026-09']['files']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09'].files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFiles202609FilesImportFromUrlAsyncKey() {
  return ['files', '/files/2026-09/files/import-from-url/async', 'POST'] as const
}

export function usePostFiles202609FilesImportFromUrlAsync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.files)['2026-09']['files']['import-from-url']['async']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.files)['2026-09']['files']['import-from-url']['async']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
      >[0]
      options?: Parameters<
        (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFiles202609FilesImportFromUrlAsyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.files)['2026-09']['files']['import-from-url']['async']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
        >[0]
        options?: Parameters<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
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
              (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
            >[0]
            options?: Parameters<
              (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09'].files['import-from-url'].async.post(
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

export function getGetFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusKey(
  params: Parameters<
    (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
  >[0],
) {
  return [
    'files',
    '/files/2026-09/files/import-from-url/async/tasks/{taskId}/status',
    params,
  ] as const
}

export function useGetFiles202609FilesImportFromUrlAsyncTasksTaskIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].files['import-from-url'].async
          .tasks(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FilesImportFromUrlAsyncTasksTaskIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].files['import-from-url'].async
          .tasks(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFiles202609FilesSearchKey(
  options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/search', keyArgs] as const
}

export function useGetFiles202609FilesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].files.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FilesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].files.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFiles202609FilesStatPathKey(
  params: Parameters<(typeof client.files)['2026-09']['files']['stat']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/stat/{path}', params, keyArgs] as const
}

export function useGetFiles202609FilesStatPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']['stat']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesStatPathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].files.stat(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FilesStatPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']['stat']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesStatPathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].files.stat(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFiles202609FilesFileIdKey(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/{fileId}', params, keyArgs] as const
}

export function useGetFiles202609FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesFileIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesFileIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFiles202609FilesFileIdKey() {
  return ['files', '/files/2026-09/files/{fileId}', 'PUT'] as const
}

export function usePutFiles202609FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFiles202609FilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09']
          .files(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFiles202609FilesFileIdKey() {
  return ['files', '/files/2026-09/files/{fileId}', 'DELETE'] as const
}

export function useDeleteFiles202609FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFiles202609FilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09']
          .files(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFiles202609FilesFileIdKey() {
  return ['files', '/files/2026-09/files/{fileId}', 'PATCH'] as const
}

export function usePatchFiles202609FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFiles202609FilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09']
          .files(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFiles202609FilesFileIdDownloadKey(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
) {
  return ['files', '/files/2026-09/files/{fileId}/download', params] as const
}

export function useGetFiles202609FilesFileIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesFileIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09']
          .files(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FilesFileIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesFileIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09']
          .files(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFiles202609FilesFileIdGdprDeleteKey() {
  return ['files', '/files/2026-09/files/{fileId}/gdpr-delete', 'DELETE'] as const
}

export function useDeleteFiles202609FilesFileIdGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFiles202609FilesFileIdGdprDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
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
              ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09']
          .files(params)
          ['gdpr-delete'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFiles202609FilesFileIdSignedUrlKey(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: Parameters<
    ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/{fileId}/signed-url', params, keyArgs] as const
}

export function useGetFiles202609FilesFileIdSignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesFileIdSignedUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09']
          .files(params)
          ['signed-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FilesFileIdSignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FilesFileIdSignedUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09']
          .files(params)
          ['signed-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFiles202609FoldersKey() {
  return ['files', '/files/2026-09/folders', 'POST'] as const
}

export function usePostFiles202609Folders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.files)['2026-09']['folders']['post']>[0]
      options?: Parameters<(typeof client.files)['2026-09']['folders']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFiles202609FoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.files)['2026-09']['folders']['post']>[0]
        options?: Parameters<(typeof client.files)['2026-09']['folders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.files)['2026-09']['folders']['post']>[0]
            options?: Parameters<(typeof client.files)['2026-09']['folders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09'].folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFiles202609FoldersSearchKey(
  options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/folders/search', keyArgs] as const
}

export function useGetFiles202609FoldersSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FoldersSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].folders.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FoldersSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FoldersSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].folders.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFiles202609FoldersFolderIdKey(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/folders/{folderId}', params, keyArgs] as const
}

export function useGetFiles202609FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FoldersFolderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FoldersFolderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFiles202609FoldersFolderIdKey() {
  return ['files', '/files/2026-09/folders/{folderId}', 'DELETE'] as const
}

export function useDeleteFiles202609FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFiles202609FoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.files)['2026-09']['folders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09']
          .folders(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFiles202609FoldersFolderIdKey() {
  return ['files', '/files/2026-09/folders/{folderId}', 'PATCH'] as const
}

export function usePatchFiles202609FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFiles202609FoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.files)['2026-09']['folders']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09']
          .folders(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFiles202609FoldersFolderPathKey(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/folders/{folderPath}', params, keyArgs] as const
}

export function useGetFiles202609FoldersFolderPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FoldersFolderPathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFiles202609FoldersFolderPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFiles202609FoldersFolderPathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.files['2026-09'].folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteFiles202609FoldersFolderPathKey() {
  return ['files', '/files/2026-09/folders/{folderPath}', 'DELETE'] as const
}

export function useDeleteFiles202609FoldersFolderPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFiles202609FoldersFolderPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.files)['2026-09']['folders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.files['2026-09']
          .folders(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
