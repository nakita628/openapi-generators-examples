import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getFileStorageKey() {
  return ['file-storage'] as const
}

export function getFileStorageDriveGroupsQueryKey(
  options: Parameters<(typeof client)['file-storage']['drive-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/drive-groups', keyArgs] as const
}

export function getFileStorageDriveGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['file-storage']['drive-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageDriveGroupsQueryKey>
  >({
    queryKey: getFileStorageDriveGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']['drive-groups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageDriveGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageDriveGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['file-storage']['drive-groups']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFileStorageDriveGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostFileStorageDriveGroupsMutationKey() {
  return ['file-storage', '/file-storage/drive-groups', 'POST'] as const
}

export function getPostFileStorageDriveGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageDriveGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']['drive-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageDriveGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['drive-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[0]
          options: Parameters<(typeof client)['file-storage']['drive-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileStorageDriveGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFileStorageDriveGroupsIdQueryKey(
  params: Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/drive-groups/{id}', params, keyArgs] as const
}

export function getFileStorageDriveGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageDriveGroupsIdQueryKey>
  >({
    queryKey: getFileStorageDriveGroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']
        ['drive-groups'](params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageDriveGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageDriveGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFileStorageDriveGroupsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteFileStorageDriveGroupsIdMutationKey() {
  return ['file-storage', '/file-storage/drive-groups/{id}', 'DELETE'] as const
}

export function getDeleteFileStorageDriveGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['drive-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileStorageDriveGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']
        ['drive-groups'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteFileStorageDriveGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['file-storage']['drive-groups']>['delete']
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
    const mutationDefaults = getDeleteFileStorageDriveGroupsIdMutationOptions<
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

export function getPatchFileStorageDriveGroupsIdMutationKey() {
  return ['file-storage', '/file-storage/drive-groups/{id}', 'PATCH'] as const
}

export function getPatchFileStorageDriveGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['drive-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFileStorageDriveGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']
        ['drive-groups'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchFileStorageDriveGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['drive-groups']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']>[0]
          options: Parameters<
            ReturnType<(typeof client)['file-storage']['drive-groups']>['patch']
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
    const mutationDefaults = getPatchFileStorageDriveGroupsIdMutationOptions<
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

export function getFileStorageDrivesQueryKey(
  options: Parameters<(typeof client)['file-storage']['drives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/drives', keyArgs] as const
}

export function getFileStorageDrivesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['file-storage']['drives']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageDrivesQueryKey>
  >({
    queryKey: getFileStorageDrivesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage'].drives.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageDrives<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['drives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageDrivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['file-storage']['drives']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFileStorageDrivesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostFileStorageDrivesMutationKey() {
  return ['file-storage', '/file-storage/drives', 'POST'] as const
}

export function getPostFileStorageDrivesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['drives']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-storage']['drives']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['drives']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageDrivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].drives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageDrives<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['drives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['drives']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-storage']['drives']['post']>[0]
          options: Parameters<(typeof client)['file-storage']['drives']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileStorageDrivesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFileStorageDrivesIdQueryKey(
  params: Parameters<(typeof client)['file-storage']['drives']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/drives/{id}', params, keyArgs] as const
}

export function getFileStorageDrivesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['drives']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageDrivesIdQueryKey>
  >({
    queryKey: getFileStorageDrivesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']
        .drives(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageDrivesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-storage']['drives']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageDrivesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFileStorageDrivesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteFileStorageDrivesIdMutationKey() {
  return ['file-storage', '/file-storage/drives/{id}', 'DELETE'] as const
}

export function getDeleteFileStorageDrivesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['drives']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileStorageDrivesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].drives(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteFileStorageDrivesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['drives']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFileStorageDrivesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchFileStorageDrivesIdMutationKey() {
  return ['file-storage', '/file-storage/drives/{id}', 'PATCH'] as const
}

export function getPatchFileStorageDrivesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['drives']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFileStorageDrivesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].drives(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchFileStorageDrivesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['drives']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['drives']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client)['file-storage']['drives']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFileStorageDrivesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFileStorageFilesQueryKey(
  options: Parameters<(typeof client)['file-storage']['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/files', keyArgs] as const
}

export function getFileStorageFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['file-storage']['files']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageFilesQueryKey>
  >({
    queryKey: getFileStorageFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage'].files.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageFiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['file-storage']['files']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFileStorageFilesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostFileStorageFilesMutationKey() {
  return ['file-storage', '/file-storage/files', 'POST'] as const
}

export function getPostFileStorageFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-storage']['files']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-storage']['files']['post']>[0]
          options: Parameters<(typeof client)['file-storage']['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileStorageFilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostFileStorageFilesSearchMutationKey() {
  return ['file-storage', '/file-storage/files/search', 'POST'] as const
}

export function getPostFileStorageFilesSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['files']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-storage']['files']['search']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['files']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageFilesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].files.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageFilesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['files']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['files']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-storage']['files']['search']['post']>[0]
          options: Parameters<(typeof client)['file-storage']['files']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileStorageFilesSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFileStorageFilesIdQueryKey(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/files/{id}', params, keyArgs] as const
}

export function getFileStorageFilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageFilesIdQueryKey>
  >({
    queryKey: getFileStorageFilesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']
        .files(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-storage']['files']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageFilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFileStorageFilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteFileStorageFilesIdMutationKey() {
  return ['file-storage', '/file-storage/files/{id}', 'DELETE'] as const
}

export function getDeleteFileStorageFilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['files']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileStorageFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteFileStorageFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['files']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFileStorageFilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchFileStorageFilesIdMutationKey() {
  return ['file-storage', '/file-storage/files/{id}', 'PATCH'] as const
}

export function getPatchFileStorageFilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['files']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFileStorageFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].files(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchFileStorageFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['files']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFileStorageFilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFileStorageFilesIdDownloadQueryKey(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/files/{id}/download', params, keyArgs] as const
}

export function getFileStorageFilesIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['files']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageFilesIdDownloadQueryKey>
  >({
    queryKey: getFileStorageFilesIdDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']
        .files(params)
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageFilesIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-storage']['files']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageFilesIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-storage']['files']>['download']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFileStorageFilesIdDownloadQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostFileStorageFoldersMutationKey() {
  return ['file-storage', '/file-storage/folders', 'POST'] as const
}

export function getPostFileStorageFoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-storage']['folders']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageFolders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['folders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-storage']['folders']['post']>[0]
          options: Parameters<(typeof client)['file-storage']['folders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileStorageFoldersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFileStorageFoldersIdQueryKey(
  params: Parameters<(typeof client)['file-storage']['folders']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/folders/{id}', params, keyArgs] as const
}

export function getFileStorageFoldersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['folders']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageFoldersIdQueryKey>
  >({
    queryKey: getFileStorageFoldersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']
        .folders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-storage']['folders']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageFoldersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFileStorageFoldersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteFileStorageFoldersIdMutationKey() {
  return ['file-storage', '/file-storage/folders/{id}', 'DELETE'] as const
}

export function getDeleteFileStorageFoldersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileStorageFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteFileStorageFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['folders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFileStorageFoldersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchFileStorageFoldersIdMutationKey() {
  return ['file-storage', '/file-storage/folders/{id}', 'PATCH'] as const
}

export function getPatchFileStorageFoldersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFileStorageFoldersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].folders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchFileStorageFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['folders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFileStorageFoldersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostFileStorageFoldersIdCopyMutationKey() {
  return ['file-storage', '/file-storage/folders/{id}/copy', 'POST'] as const
}

export function getPostFileStorageFoldersIdCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageFoldersIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage'].folders(params).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageFoldersIdCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['folders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['file-storage']['folders']>['copy']['post']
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
    const mutationDefaults = getPostFileStorageFoldersIdCopyMutationOptions<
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

export function getFileStorageSharedLinksQueryKey(
  options: Parameters<(typeof client)['file-storage']['shared-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/shared-links', keyArgs] as const
}

export function getFileStorageSharedLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['file-storage']['shared-links']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageSharedLinksQueryKey>
  >({
    queryKey: getFileStorageSharedLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']['shared-links'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageSharedLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageSharedLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['file-storage']['shared-links']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFileStorageSharedLinksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostFileStorageSharedLinksMutationKey() {
  return ['file-storage', '/file-storage/shared-links', 'POST'] as const
}

export function getPostFileStorageSharedLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-storage']['shared-links']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['shared-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageSharedLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']['shared-links'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageSharedLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['shared-links']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-storage']['shared-links']['post']>[0]
          options: Parameters<(typeof client)['file-storage']['shared-links']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileStorageSharedLinksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFileStorageSharedLinksIdQueryKey(
  params: Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/shared-links/{id}', params, keyArgs] as const
}

export function getFileStorageSharedLinksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageSharedLinksIdQueryKey>
  >({
    queryKey: getFileStorageSharedLinksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']
        ['shared-links'](params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageSharedLinksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageSharedLinksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFileStorageSharedLinksIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteFileStorageSharedLinksIdMutationKey() {
  return ['file-storage', '/file-storage/shared-links/{id}', 'DELETE'] as const
}

export function getDeleteFileStorageSharedLinksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['shared-links']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileStorageSharedLinksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']
        ['shared-links'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteFileStorageSharedLinksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['file-storage']['shared-links']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['file-storage']['shared-links']>['delete']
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
    const mutationDefaults = getDeleteFileStorageSharedLinksIdMutationOptions<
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

export function getPatchFileStorageSharedLinksIdMutationKey() {
  return ['file-storage', '/file-storage/shared-links/{id}', 'PATCH'] as const
}

export function getPatchFileStorageSharedLinksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['shared-links']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFileStorageSharedLinksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']
        ['shared-links'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchFileStorageSharedLinksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['shared-links']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['file-storage']['shared-links']>['patch']>[0]
          options: Parameters<
            ReturnType<(typeof client)['file-storage']['shared-links']>['patch']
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
    const mutationDefaults = getPatchFileStorageSharedLinksIdMutationOptions<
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

export function getPostFileStorageUploadSessionsMutationKey() {
  return ['file-storage', '/file-storage/upload-sessions', 'POST'] as const
}

export function getPostFileStorageUploadSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['upload-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-storage']['upload-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[0]
      options: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageUploadSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']['upload-sessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageUploadSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-storage']['upload-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-storage']['upload-sessions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[0]
          options: Parameters<(typeof client)['file-storage']['upload-sessions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileStorageUploadSessionsMutationOptions<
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

export function getFileStorageUploadSessionsIdQueryKey(
  params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file-storage', '/file-storage/upload-sessions/{id}', params, keyArgs] as const
}

export function getFileStorageUploadSessionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileStorageUploadSessionsIdQueryKey>
  >({
    queryKey: getFileStorageUploadSessionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-storage']
        ['upload-sessions'](params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFileStorageUploadSessionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFileStorageUploadSessionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFileStorageUploadSessionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutFileStorageUploadSessionsIdMutationKey() {
  return ['file-storage', '/file-storage/upload-sessions/{id}', 'PUT'] as const
}

export function getPutFileStorageUploadSessionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>[0]
      options: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFileStorageUploadSessionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']
        ['upload-sessions'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutFileStorageUploadSessionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']>[0]
          options: Parameters<
            ReturnType<(typeof client)['file-storage']['upload-sessions']>['put']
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
    const mutationDefaults = getPutFileStorageUploadSessionsIdMutationOptions<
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

export function getDeleteFileStorageUploadSessionsIdMutationKey() {
  return ['file-storage', '/file-storage/upload-sessions/{id}', 'DELETE'] as const
}

export function getDeleteFileStorageUploadSessionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']>[0]
      options: Parameters<
        ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileStorageUploadSessionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']
        ['upload-sessions'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteFileStorageUploadSessionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['file-storage']['upload-sessions']>['delete']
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
    const mutationDefaults = getDeleteFileStorageUploadSessionsIdMutationOptions<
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

export function getPostFileStorageUploadSessionsIdFinishMutationKey() {
  return ['file-storage', '/file-storage/upload-sessions/{id}/finish', 'POST'] as const
}

export function getPostFileStorageUploadSessionsIdFinishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-storage']['upload-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileStorageUploadSessionsIdFinishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-storage']
        ['upload-sessions'](params)
        .finish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostFileStorageUploadSessionsIdFinish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-storage']['upload-sessions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['file-storage']['upload-sessions']>['finish']['post']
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
    const mutationDefaults = getPostFileStorageUploadSessionsIdFinishMutationOptions<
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
