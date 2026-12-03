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

export function getAuthKey() {
  return ['auth'] as const
}

export function getAuthorizeKey() {
  return ['authorize'] as const
}

export function getAuthorizeTokenKey() {
  return ['authorizeToken'] as const
}

export function getDevicePairingKey() {
  return ['devicePairing'] as const
}

export function getFolderKey() {
  return ['folder'] as const
}

export function getItemKey() {
  return ['item'] as const
}

export function getMiscKey() {
  return ['misc'] as const
}

export function getOfflineVaultKey() {
  return ['offlineVault'] as const
}

export function getOpenapiJsonKey() {
  return ['openapi.json'] as const
}

export function getSecureSendKey() {
  return ['secureSend'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getWebauthnKey() {
  return ['webauthn'] as const
}

export function getPostAuthorizeMutationKey() {
  return ['authorize', '/authorize', 'POST'] as const
}

export function getPostAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorize.post>[0]
      options?: Parameters<typeof client.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.authorize.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.authorize.post>[0]
          options?: Parameters<typeof client.authorize.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthorizeTokenMutationKey() {
  return ['authorizeToken', '/authorizeToken', 'POST'] as const
}

export function getPostAuthorizeTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizeToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorizeToken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorizeToken.post>[0]
      options?: Parameters<typeof client.authorizeToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorizeToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizeToken<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizeToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.authorizeToken.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.authorizeToken.post>[0]
          options?: Parameters<typeof client.authorizeToken.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizeTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthLogoutMutationKey() {
  return ['auth', '/auth/logout', 'POST'] as const
}

export function getPostAuthLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.logout.post>[0]
      options?: Parameters<typeof client.auth.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.logout.post>[0]
          options?: Parameters<typeof client.auth.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getItemGetQueryKey(options?: Parameters<typeof client.item.get.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['item', '/item/get', keyArgs] as const
}

export function getItemGetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.item.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.get.get>>['error'], null>,
>(options?: Parameters<typeof client.item.get.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.item.get.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemGetQueryKey>
  >({
    queryKey: getItemGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.item.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItemGet<
  TData = Extract<Awaited<ReturnType<typeof client.item.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.get.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.item.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemGet<
  TData = Extract<Awaited<ReturnType<typeof client.item.get.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.get.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.item.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemInFoldersQueryKey(options: Parameters<typeof client.item.inFolders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['item', '/item/inFolders', keyArgs] as const
}

export function getItemInFoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.item.inFolders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.inFolders.get>>['error'], null>,
>(options: Parameters<typeof client.item.inFolders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.item.inFolders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemInFoldersQueryKey>
  >({
    queryKey: getItemInFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.item.inFolders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItemInFolders<
  TData = Extract<Awaited<ReturnType<typeof client.item.inFolders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.inFolders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.inFolders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemInFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.item.inFolders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getItemInFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemInFolders<
  TData = Extract<Awaited<ReturnType<typeof client.item.inFolders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.inFolders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.inFolders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemInFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.item.inFolders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getItemInFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemFindByUrlQueryKey(options: Parameters<typeof client.item.findByUrl.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['item', '/item/findByUrl', keyArgs] as const
}

export function getItemFindByUrlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.item.findByUrl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.findByUrl.get>>['error'], null>,
>(options: Parameters<typeof client.item.findByUrl.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.item.findByUrl.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemFindByUrlQueryKey>
  >({
    queryKey: getItemFindByUrlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.item.findByUrl.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItemFindByUrl<
  TData = Extract<Awaited<ReturnType<typeof client.item.findByUrl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.findByUrl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.findByUrl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemFindByUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.item.findByUrl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getItemFindByUrlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemFindByUrl<
  TData = Extract<Awaited<ReturnType<typeof client.item.findByUrl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.findByUrl.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.findByUrl.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemFindByUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.item.findByUrl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getItemFindByUrlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemGetOtpQueryKey(options: Parameters<typeof client.item.getOtp.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['item', '/item/getOtp', keyArgs] as const
}

export function getItemGetOtpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.item.getOtp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.getOtp.get>>['error'], null>,
>(options: Parameters<typeof client.item.getOtp.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.item.getOtp.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemGetOtpQueryKey>
  >({
    queryKey: getItemGetOtpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.item.getOtp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItemGetOtp<
  TData = Extract<Awaited<ReturnType<typeof client.item.getOtp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.getOtp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.getOtp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemGetOtpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.item.getOtp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getItemGetOtpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemGetOtp<
  TData = Extract<Awaited<ReturnType<typeof client.item.getOtp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.getOtp.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.getOtp.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemGetOtpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.item.getOtp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getItemGetOtpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemChangesQueryKey(options: Parameters<typeof client.item.changes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['item', '/item/changes', keyArgs] as const
}

export function getItemChangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.item.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.changes.get>>['error'], null>,
>(options: Parameters<typeof client.item.changes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.item.changes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemChangesQueryKey>
  >({
    queryKey: getItemChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.item.changes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItemChanges<
  TData = Extract<Awaited<ReturnType<typeof client.item.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.item.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getItemChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemChanges<
  TData = Extract<Awaited<ReturnType<typeof client.item.changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.changes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.changes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.item.changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getItemChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getItemAllTagsQueryKey() {
  return ['item', '/item/allTags'] as const
}

export function getItemAllTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.item.allTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.allTags.get>>['error'], null>,
>(options?: Parameters<typeof client.item.allTags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.item.allTags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemAllTagsQueryKey>
  >({
    queryKey: getItemAllTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.item.allTags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useItemAllTags<
  TData = Extract<Awaited<ReturnType<typeof client.item.allTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.allTags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.allTags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemAllTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.item.allTags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getItemAllTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseItemAllTags<
  TData = Extract<Awaited<ReturnType<typeof client.item.allTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.item.allTags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.item.allTags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemAllTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.item.allTags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getItemAllTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostItemCreateMutationKey() {
  return ['item', '/item/create', 'POST'] as const
}

export function getPostItemCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item.create.post>[0]
      options?: Parameters<typeof client.item.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostItemCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.item.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.item.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.item.create.post>[0]
          options?: Parameters<typeof client.item.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostItemCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutItemUpdateMutationKey() {
  return ['item', '/item/update', 'PUT'] as const
}

export function getPutItemUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.update.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.update.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.item.update.put>[0]
      options?: Parameters<typeof client.item.update.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItemUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.update.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutItemUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.item.update.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.item.update.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.item.update.put>[0]
          options?: Parameters<typeof client.item.update.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutItemUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteItemDeleteMutationKey() {
  return ['item', '/item/delete', 'DELETE'] as const
}

export function getDeleteItemDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.item.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.item.delete.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.item.delete.delete>[0]
      options: Parameters<typeof client.item.delete.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.item.delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteItemDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.item.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.item.delete.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.item.delete.delete>[0]
          options: Parameters<typeof client.item.delete.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteItemDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFolderListFoldersQueryKey(
  options?: Parameters<typeof client.folder.listFolders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folder', '/folder/listFolders', keyArgs] as const
}

export function getFolderListFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.folder.listFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder.listFolders.get>>['error'], null>,
>(options?: Parameters<typeof client.folder.listFolders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.folder.listFolders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFolderListFoldersQueryKey>
  >({
    queryKey: getFolderListFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.folder.listFolders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFolderListFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.folder.listFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder.listFolders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.folder.listFolders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFolderListFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folder.listFolders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFolderListFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFolderListFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.folder.listFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder.listFolders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.folder.listFolders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFolderListFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folder.listFolders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFolderListFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFolderWritableFoldersQueryKey() {
  return ['folder', '/folder/writableFolders'] as const
}

export function getFolderWritableFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.folder.writableFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder.writableFolders.get>>['error'], null>,
>(options?: Parameters<typeof client.folder.writableFolders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.folder.writableFolders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFolderWritableFoldersQueryKey>
  >({
    queryKey: getFolderWritableFoldersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.folder.writableFolders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFolderWritableFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.folder.writableFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder.writableFolders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.folder.writableFolders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFolderWritableFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folder.writableFolders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFolderWritableFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFolderWritableFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.folder.writableFolders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folder.writableFolders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.folder.writableFolders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFolderWritableFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folder.writableFolders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFolderWritableFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFolderCreateMutationKey() {
  return ['folder', '/folder/create', 'POST'] as const
}

export function getPostFolderCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folder.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folder.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folder.create.post>[0]
      options?: Parameters<typeof client.folder.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFolderCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folder.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFolderCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.folder.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folder.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.folder.create.post>[0]
          options?: Parameters<typeof client.folder.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFolderCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutFolderUpdateMutationKey() {
  return ['folder', '/folder/update', 'PUT'] as const
}

export function getPutFolderUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folder.update.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folder.update.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folder.update.put>[0]
      options?: Parameters<typeof client.folder.update.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFolderUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folder.update.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFolderUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.folder.update.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folder.update.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.folder.update.put>[0]
          options?: Parameters<typeof client.folder.update.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFolderUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFolderDeleteMutationKey() {
  return ['folder', '/folder/delete', 'DELETE'] as const
}

export function getDeleteFolderDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folder.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folder.delete.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.folder.delete.delete>[0]
      options: Parameters<typeof client.folder.delete.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFolderDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folder.delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFolderDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.folder.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.folder.delete.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.folder.delete.delete>[0]
          options: Parameters<typeof client.folder.delete.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFolderDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserListQueryKey(options?: Parameters<typeof client.user.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/list', keyArgs] as const
}

export function getUserListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.list.get>>['error'], null>,
>(options?: Parameters<typeof client.user.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserListQueryKey>
  >({
    queryKey: getUserListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserList<
  TData = Extract<Awaited<ReturnType<typeof client.user.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserList<
  TData = Extract<Awaited<ReturnType<typeof client.user.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMiscRefreshExtensionSettingsQueryKey() {
  return ['misc', '/misc/refreshExtensionSettings'] as const
}

export function getMiscRefreshExtensionSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.misc.refreshExtensionSettings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMiscRefreshExtensionSettingsQueryKey>
  >({
    queryKey: getMiscRefreshExtensionSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.misc.refreshExtensionSettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMiscRefreshExtensionSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMiscRefreshExtensionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.misc.refreshExtensionSettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMiscRefreshExtensionSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMiscRefreshExtensionSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMiscRefreshExtensionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.misc.refreshExtensionSettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMiscRefreshExtensionSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMiscRefreshExtensionSettingsMutationKey() {
  return ['misc', '/misc/refreshExtensionSettings', 'POST'] as const
}

export function getPostMiscRefreshExtensionSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.misc.refreshExtensionSettings.post>[0]
      options?: Parameters<typeof client.misc.refreshExtensionSettings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMiscRefreshExtensionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.misc.refreshExtensionSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMiscRefreshExtensionSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.misc.refreshExtensionSettings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.misc.refreshExtensionSettings.post>[0]
          options?: Parameters<typeof client.misc.refreshExtensionSettings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMiscRefreshExtensionSettingsMutationOptions<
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

export function getPostWebauthnCreateMutationKey() {
  return ['webauthn', '/webauthn/create', 'POST'] as const
}

export function getPostWebauthnCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webauthn.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webauthn.create.post>[0]
      options?: Parameters<typeof client.webauthn.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebauthnCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webauthn.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebauthnCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webauthn.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webauthn.create.post>[0]
          options?: Parameters<typeof client.webauthn.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebauthnCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebauthnListQueryKey(options?: Parameters<typeof client.webauthn.list.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webauthn', '/webauthn/list', keyArgs] as const
}

export function getWebauthnListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webauthn.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.list.get>>['error'], null>,
>(options?: Parameters<typeof client.webauthn.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webauthn.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebauthnListQueryKey>
  >({
    queryKey: getWebauthnListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webauthn.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebauthnList<
  TData = Extract<Awaited<ReturnType<typeof client.webauthn.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webauthn.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebauthnListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webauthn.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebauthnListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebauthnList<
  TData = Extract<Awaited<ReturnType<typeof client.webauthn.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webauthn.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebauthnListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webauthn.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebauthnListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWebauthnAssertMutationKey() {
  return ['webauthn', '/webauthn/assert', 'POST'] as const
}

export function getPostWebauthnAssertMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.assert.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webauthn.assert.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webauthn.assert.post>[0]
      options?: Parameters<typeof client.webauthn.assert.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebauthnAssertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webauthn.assert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebauthnAssert<
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.assert.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webauthn.assert.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webauthn.assert.post>[0]
          options?: Parameters<typeof client.webauthn.assert.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebauthnAssertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebauthnDeleteMutationKey() {
  return ['webauthn', '/webauthn/delete', 'DELETE'] as const
}

export function getDeleteWebauthnDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webauthn.delete.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.webauthn.delete.delete>[0]
      options: Parameters<typeof client.webauthn.delete.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebauthnDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webauthn.delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebauthnDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.webauthn.delete.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webauthn.delete.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.webauthn.delete.delete>[0]
          options: Parameters<typeof client.webauthn.delete.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebauthnDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfflineVaultPolicyQueryKey() {
  return ['offlineVault', '/offlineVault/policy'] as const
}

export function getOfflineVaultPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offlineVault.policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offlineVault.policy.get>>['error'], null>,
>(options?: Parameters<typeof client.offlineVault.policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offlineVault.policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfflineVaultPolicyQueryKey>
  >({
    queryKey: getOfflineVaultPolicyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offlineVault.policy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOfflineVaultPolicy<
  TData = Extract<
    Awaited<ReturnType<typeof client.offlineVault.policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offlineVault.policy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.offlineVault.policy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfflineVaultPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offlineVault.policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOfflineVaultPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOfflineVaultPolicy<
  TData = Extract<
    Awaited<ReturnType<typeof client.offlineVault.policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offlineVault.policy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.offlineVault.policy.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfflineVaultPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offlineVault.policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOfflineVaultPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSecureSendPolicyQueryKey() {
  return ['secureSend', '/secureSend/policy'] as const
}

export function getSecureSendPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.secureSend.policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.policy.get>>['error'], null>,
>(options?: Parameters<typeof client.secureSend.policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secureSend.policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecureSendPolicyQueryKey>
  >({
    queryKey: getSecureSendPolicyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secureSend.policy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecureSendPolicy<
  TData = Extract<
    Awaited<ReturnType<typeof client.secureSend.policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.policy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secureSend.policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecureSendPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secureSend.policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecureSendPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecureSendPolicy<
  TData = Extract<
    Awaited<ReturnType<typeof client.secureSend.policy.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.policy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secureSend.policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecureSendPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secureSend.policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecureSendPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSecureSendCreateMutationKey() {
  return ['secureSend', '/secureSend/create', 'POST'] as const
}

export function getPostSecureSendCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secureSend.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secureSend.create.post>[0]
      options?: Parameters<typeof client.secureSend.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecureSendCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secureSend.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecureSendCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.secureSend.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.secureSend.create.post>[0]
          options?: Parameters<typeof client.secureSend.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecureSendCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecureSendListQueryKey(
  options?: Parameters<typeof client.secureSend.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secureSend', '/secureSend/list', keyArgs] as const
}

export function getSecureSendListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secureSend.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.list.get>>['error'], null>,
>(options?: Parameters<typeof client.secureSend.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secureSend.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecureSendListQueryKey>
  >({
    queryKey: getSecureSendListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secureSend.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecureSendList<
  TData = Extract<Awaited<ReturnType<typeof client.secureSend.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secureSend.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecureSendListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secureSend.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecureSendListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecureSendList<
  TData = Extract<Awaited<ReturnType<typeof client.secureSend.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secureSend.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecureSendListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secureSend.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecureSendListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSecureSendRevokeMutationKey() {
  return ['secureSend', '/secureSend/revoke', 'DELETE'] as const
}

export function getDeleteSecureSendRevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.revoke.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secureSend.revoke.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.secureSend.revoke.delete>[0]
      options: Parameters<typeof client.secureSend.revoke.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecureSendRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secureSend.revoke.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecureSendRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.secureSend.revoke.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.secureSend.revoke.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.secureSend.revoke.delete>[0]
          options: Parameters<typeof client.secureSend.revoke.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSecureSendRevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOpenapiJsonQueryKey() {
  return ['openapi.json', '/openapi.json'] as const
}

export function getOpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiJsonQueryKey>
  >({
    queryKey: getOpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicePairingCapabilitiesQueryKey() {
  return ['devicePairing', '/devicePairing/capabilities'] as const
}

export function getDevicePairingCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.devicePairing.capabilities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicePairingCapabilitiesQueryKey>
  >({
    queryKey: getDevicePairingCapabilitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.devicePairing.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDevicePairingCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicePairingCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devicePairing.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicePairingCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicePairingCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.devicePairing.capabilities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicePairingCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devicePairing.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicePairingCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDevicePairingCredentialStatusMutationKey() {
  return ['devicePairing', '/devicePairing/credentialStatus', 'POST'] as const
}

export function getPostDevicePairingCredentialStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.devicePairing.credentialStatus.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.devicePairing.credentialStatus.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.devicePairing.credentialStatus.post>[0]
      options?: Parameters<typeof client.devicePairing.credentialStatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicePairingCredentialStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devicePairing.credentialStatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicePairingCredentialStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.devicePairing.credentialStatus.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.devicePairing.credentialStatus.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.devicePairing.credentialStatus.post>[0]
          options?: Parameters<typeof client.devicePairing.credentialStatus.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicePairingCredentialStatusMutationOptions<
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

export function getPostDevicePairingClaimMutationKey() {
  return ['devicePairing', '/devicePairing/claim', 'POST'] as const
}

export function getPostDevicePairingClaimMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.devicePairing.claim.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.devicePairing.claim.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.devicePairing.claim.post>[0]
      options?: Parameters<typeof client.devicePairing.claim.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicePairingClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devicePairing.claim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicePairingClaim<
  TError = Exclude<Awaited<ReturnType<typeof client.devicePairing.claim.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.devicePairing.claim.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.devicePairing.claim.post>[0]
          options?: Parameters<typeof client.devicePairing.claim.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicePairingClaimMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDevicePairingStatusMutationKey() {
  return ['devicePairing', '/devicePairing/status', 'POST'] as const
}

export function getPostDevicePairingStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.devicePairing.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.devicePairing.status.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.devicePairing.status.post>[0]
      options?: Parameters<typeof client.devicePairing.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicePairingStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devicePairing.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicePairingStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.devicePairing.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.devicePairing.status.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.devicePairing.status.post>[0]
          options?: Parameters<typeof client.devicePairing.status.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicePairingStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDevicePairingConsumeMutationKey() {
  return ['devicePairing', '/devicePairing/consume', 'POST'] as const
}

export function getPostDevicePairingConsumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.devicePairing.consume.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.devicePairing.consume.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.devicePairing.consume.post>[0]
      options?: Parameters<typeof client.devicePairing.consume.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicePairingConsumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devicePairing.consume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicePairingConsume<
  TError = Exclude<Awaited<ReturnType<typeof client.devicePairing.consume.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.devicePairing.consume.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.devicePairing.consume.post>[0]
          options?: Parameters<typeof client.devicePairing.consume.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicePairingConsumeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
