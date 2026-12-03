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

export function getBooksKey() {
  return ['books'] as const
}

export function getPostBooksV1CloudloadingAddBookMutationKey() {
  return ['books', '/books/v1/cloudloading/addBook', 'POST'] as const
}

export function getPostBooksV1CloudloadingAddBookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.addBook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.cloudloading.addBook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[0]
      options?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1CloudloadingAddBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.cloudloading.addBook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1CloudloadingAddBook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.addBook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.cloudloading.addBook.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[0]
          options?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1CloudloadingAddBookMutationOptions<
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

export function getPostBooksV1CloudloadingDeleteBookMutationKey() {
  return ['books', '/books/v1/cloudloading/deleteBook', 'POST'] as const
}

export function getPostBooksV1CloudloadingDeleteBookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.deleteBook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.cloudloading.deleteBook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[0]
      options: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1CloudloadingDeleteBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.cloudloading.deleteBook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1CloudloadingDeleteBook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.deleteBook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.cloudloading.deleteBook.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[0]
          options: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1CloudloadingDeleteBookMutationOptions<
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

export function getPostBooksV1CloudloadingUpdateBookMutationKey() {
  return ['books', '/books/v1/cloudloading/updateBook', 'POST'] as const
}

export function getPostBooksV1CloudloadingUpdateBookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.updateBook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.cloudloading.updateBook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[0]
      options?: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1CloudloadingUpdateBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.cloudloading.updateBook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1CloudloadingUpdateBook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.updateBook.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.cloudloading.updateBook.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[0]
          options?: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1CloudloadingUpdateBookMutationOptions<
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

export function getBooksV1DictionaryListOfflineMetadataQueryKey(
  options: Parameters<typeof client.books.v1.dictionary.listOfflineMetadata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/dictionary/listOfflineMetadata', keyArgs] as const
}

export function getBooksV1DictionaryListOfflineMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.books.v1.dictionary.listOfflineMetadata.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1DictionaryListOfflineMetadataQueryKey>
  >({
    queryKey: getBooksV1DictionaryListOfflineMetadataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.dictionary.listOfflineMetadata.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1DictionaryListOfflineMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1DictionaryListOfflineMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.dictionary.listOfflineMetadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBooksV1DictionaryListOfflineMetadataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1DictionaryListOfflineMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1DictionaryListOfflineMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.dictionary.listOfflineMetadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBooksV1DictionaryListOfflineMetadataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1FamilysharingGetFamilyInfoQueryKey(
  options?: Parameters<typeof client.books.v1.familysharing.getFamilyInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/familysharing/getFamilyInfo', keyArgs] as const
}

export function getBooksV1FamilysharingGetFamilyInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.familysharing.getFamilyInfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1FamilysharingGetFamilyInfoQueryKey>
  >({
    queryKey: getBooksV1FamilysharingGetFamilyInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.familysharing.getFamilyInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1FamilysharingGetFamilyInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1FamilysharingGetFamilyInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.familysharing.getFamilyInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1FamilysharingGetFamilyInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1FamilysharingGetFamilyInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1FamilysharingGetFamilyInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.familysharing.getFamilyInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1FamilysharingGetFamilyInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBooksV1FamilysharingShareMutationKey() {
  return ['books', '/books/v1/familysharing/share', 'POST'] as const
}

export function getPostBooksV1FamilysharingShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.share.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.familysharing.share.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.familysharing.share.post>[0]
      options?: Parameters<typeof client.books.v1.familysharing.share.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1FamilysharingShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.familysharing.share.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1FamilysharingShare<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.share.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.familysharing.share.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.familysharing.share.post>[0]
          options?: Parameters<typeof client.books.v1.familysharing.share.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1FamilysharingShareMutationOptions<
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

export function getPostBooksV1FamilysharingUnshareMutationKey() {
  return ['books', '/books/v1/familysharing/unshare', 'POST'] as const
}

export function getPostBooksV1FamilysharingUnshareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.unshare.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.familysharing.unshare.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.familysharing.unshare.post>[0]
      options?: Parameters<typeof client.books.v1.familysharing.unshare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1FamilysharingUnshareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.familysharing.unshare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1FamilysharingUnshare<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.unshare.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.familysharing.unshare.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.familysharing.unshare.post>[0]
          options?: Parameters<typeof client.books.v1.familysharing.unshare.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1FamilysharingUnshareMutationOptions<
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

export function getBooksV1MyconfigGetUserSettingsQueryKey(
  options?: Parameters<typeof client.books.v1.myconfig.getUserSettings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/myconfig/getUserSettings', keyArgs] as const
}

export function getBooksV1MyconfigGetUserSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.myconfig.getUserSettings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1MyconfigGetUserSettingsQueryKey>
  >({
    queryKey: getBooksV1MyconfigGetUserSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.myconfig.getUserSettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1MyconfigGetUserSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MyconfigGetUserSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.myconfig.getUserSettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1MyconfigGetUserSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1MyconfigGetUserSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MyconfigGetUserSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.myconfig.getUserSettings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1MyconfigGetUserSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBooksV1MyconfigReleaseDownloadAccessMutationKey() {
  return ['books', '/books/v1/myconfig/releaseDownloadAccess', 'POST'] as const
}

export function getPostBooksV1MyconfigReleaseDownloadAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.releaseDownloadAccess.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.releaseDownloadAccess.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[0]
      options: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MyconfigReleaseDownloadAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.myconfig.releaseDownloadAccess.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MyconfigReleaseDownloadAccess<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.releaseDownloadAccess.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.myconfig.releaseDownloadAccess.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[0]
          options: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1MyconfigReleaseDownloadAccessMutationOptions<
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

export function getPostBooksV1MyconfigRequestAccessMutationKey() {
  return ['books', '/books/v1/myconfig/requestAccess', 'POST'] as const
}

export function getPostBooksV1MyconfigRequestAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.requestAccess.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.requestAccess.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[0]
      options: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MyconfigRequestAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.myconfig.requestAccess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MyconfigRequestAccess<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.requestAccess.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.myconfig.requestAccess.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[0]
          options: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1MyconfigRequestAccessMutationOptions<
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

export function getPostBooksV1MyconfigSyncVolumeLicensesMutationKey() {
  return ['books', '/books/v1/myconfig/syncVolumeLicenses', 'POST'] as const
}

export function getPostBooksV1MyconfigSyncVolumeLicensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.syncVolumeLicenses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.syncVolumeLicenses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[0]
      options: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MyconfigSyncVolumeLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.myconfig.syncVolumeLicenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MyconfigSyncVolumeLicenses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.syncVolumeLicenses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.myconfig.syncVolumeLicenses.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[0]
          options: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1MyconfigSyncVolumeLicensesMutationOptions<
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

export function getPostBooksV1MyconfigUpdateUserSettingsMutationKey() {
  return ['books', '/books/v1/myconfig/updateUserSettings', 'POST'] as const
}

export function getPostBooksV1MyconfigUpdateUserSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.updateUserSettings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.updateUserSettings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[0]
      options?: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MyconfigUpdateUserSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.myconfig.updateUserSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MyconfigUpdateUserSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.updateUserSettings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.myconfig.updateUserSettings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[0]
          options?: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1MyconfigUpdateUserSettingsMutationOptions<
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

export function getBooksV1MylibraryAnnotationsQueryKey(
  options?: Parameters<typeof client.books.v1.mylibrary.annotations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/annotations', keyArgs] as const
}

export function getBooksV1MylibraryAnnotationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.mylibrary.annotations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1MylibraryAnnotationsQueryKey>
  >({
    queryKey: getBooksV1MylibraryAnnotationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.mylibrary.annotations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1MylibraryAnnotations<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryAnnotationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.mylibrary.annotations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1MylibraryAnnotationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1MylibraryAnnotations<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryAnnotationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.mylibrary.annotations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1MylibraryAnnotationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBooksV1MylibraryAnnotationsMutationKey() {
  return ['books', '/books/v1/mylibrary/annotations', 'POST'] as const
}

export function getPostBooksV1MylibraryAnnotationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.books.v1.mylibrary.annotations.post>[0]
      options?: Parameters<typeof client.books.v1.mylibrary.annotations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MylibraryAnnotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary.annotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MylibraryAnnotations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.books.v1.mylibrary.annotations.post>[0]
          options?: Parameters<typeof client.books.v1.mylibrary.annotations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1MylibraryAnnotationsMutationOptions<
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

export function getPostBooksV1MylibraryAnnotationsSummaryMutationKey() {
  return ['books', '/books/v1/mylibrary/annotations/summary', 'POST'] as const
}

export function getPostBooksV1MylibraryAnnotationsSummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.summary.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.summary.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[0]
      options: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MylibraryAnnotationsSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary.annotations.summary.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MylibraryAnnotationsSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.summary.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.summary.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[0]
          options: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1MylibraryAnnotationsSummaryMutationOptions<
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

export function getPutBooksV1MylibraryAnnotationsAnnotationIdMutationKey() {
  return ['books', '/books/v1/mylibrary/annotations/{annotationId}', 'PUT'] as const
}

export function getPutBooksV1MylibraryAnnotationsAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.books.v1.mylibrary.annotations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBooksV1MylibraryAnnotationsAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary.annotations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBooksV1MylibraryAnnotationsAnnotationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.books.v1.mylibrary.annotations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBooksV1MylibraryAnnotationsAnnotationIdMutationOptions<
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

export function getDeleteBooksV1MylibraryAnnotationsAnnotationIdMutationKey() {
  return ['books', '/books/v1/mylibrary/annotations/{annotationId}', 'DELETE'] as const
}

export function getDeleteBooksV1MylibraryAnnotationsAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.books.v1.mylibrary.annotations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBooksV1MylibraryAnnotationsAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary
        .annotations(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBooksV1MylibraryAnnotationsAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.books.v1.mylibrary.annotations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']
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
  const mutationDefaults = getDeleteBooksV1MylibraryAnnotationsAnnotationIdMutationOptions<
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

export function getBooksV1MylibraryBookshelvesQueryKey(
  options?: Parameters<typeof client.books.v1.mylibrary.bookshelves.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/bookshelves', keyArgs] as const
}

export function getBooksV1MylibraryBookshelvesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.mylibrary.bookshelves.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1MylibraryBookshelvesQueryKey>
  >({
    queryKey: getBooksV1MylibraryBookshelvesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.mylibrary.bookshelves.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1MylibraryBookshelves<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryBookshelvesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.mylibrary.bookshelves.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1MylibraryBookshelvesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1MylibraryBookshelves<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryBookshelvesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.mylibrary.bookshelves.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1MylibraryBookshelvesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1MylibraryBookshelvesShelfQueryKey(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}', params, keyArgs] as const
}

export function getBooksV1MylibraryBookshelvesShelfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1MylibraryBookshelvesShelfQueryKey>
  >({
    queryKey: getBooksV1MylibraryBookshelvesShelfQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.mylibrary
        .bookshelves(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1MylibraryBookshelvesShelf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryBookshelvesShelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1MylibraryBookshelvesShelfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1MylibraryBookshelvesShelf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryBookshelvesShelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1MylibraryBookshelvesShelfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBooksV1MylibraryBookshelvesShelfAddVolumeMutationKey() {
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/addVolume', 'POST'] as const
}

export function getPostBooksV1MylibraryBookshelvesShelfAddVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MylibraryBookshelvesShelfAddVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary
        .bookshelves(params)
        .addVolume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MylibraryBookshelvesShelfAddVolume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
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
  const mutationDefaults = getPostBooksV1MylibraryBookshelvesShelfAddVolumeMutationOptions<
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

export function getPostBooksV1MylibraryBookshelvesShelfClearVolumesMutationKey() {
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/clearVolumes', 'POST'] as const
}

export function getPostBooksV1MylibraryBookshelvesShelfClearVolumesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MylibraryBookshelvesShelfClearVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary
        .bookshelves(params)
        .clearVolumes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MylibraryBookshelvesShelfClearVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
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
  const mutationDefaults = getPostBooksV1MylibraryBookshelvesShelfClearVolumesMutationOptions<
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

export function getPostBooksV1MylibraryBookshelvesShelfMoveVolumeMutationKey() {
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/moveVolume', 'POST'] as const
}

export function getPostBooksV1MylibraryBookshelvesShelfMoveVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MylibraryBookshelvesShelfMoveVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary
        .bookshelves(params)
        .moveVolume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MylibraryBookshelvesShelfMoveVolume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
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
  const mutationDefaults = getPostBooksV1MylibraryBookshelvesShelfMoveVolumeMutationOptions<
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

export function getPostBooksV1MylibraryBookshelvesShelfRemoveVolumeMutationKey() {
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/removeVolume', 'POST'] as const
}

export function getPostBooksV1MylibraryBookshelvesShelfRemoveVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MylibraryBookshelvesShelfRemoveVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary
        .bookshelves(params)
        .removeVolume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MylibraryBookshelvesShelfRemoveVolume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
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
  const mutationDefaults = getPostBooksV1MylibraryBookshelvesShelfRemoveVolumeMutationOptions<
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

export function getBooksV1MylibraryBookshelvesShelfVolumesQueryKey(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: Parameters<
    ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/volumes', params, keyArgs] as const
}

export function getBooksV1MylibraryBookshelvesShelfVolumesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: Parameters<
    ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1MylibraryBookshelvesShelfVolumesQueryKey>
  >({
    queryKey: getBooksV1MylibraryBookshelvesShelfVolumesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.mylibrary
        .bookshelves(params)
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1MylibraryBookshelvesShelfVolumes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryBookshelvesShelfVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1MylibraryBookshelvesShelfVolumesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1MylibraryBookshelvesShelfVolumes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryBookshelvesShelfVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1MylibraryBookshelvesShelfVolumesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1MylibraryReadingpositionsVolumeIdQueryKey(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/readingpositions/{volumeId}', params, keyArgs] as const
}

export function getBooksV1MylibraryReadingpositionsVolumeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1MylibraryReadingpositionsVolumeIdQueryKey>
  >({
    queryKey: getBooksV1MylibraryReadingpositionsVolumeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.mylibrary
        .readingpositions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1MylibraryReadingpositionsVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryReadingpositionsVolumeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1MylibraryReadingpositionsVolumeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1MylibraryReadingpositionsVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1MylibraryReadingpositionsVolumeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1MylibraryReadingpositionsVolumeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBooksV1MylibraryReadingpositionsVolumeIdSetPositionMutationKey() {
  return ['books', '/books/v1/mylibrary/readingpositions/{volumeId}/setPosition', 'POST'] as const
}

export function getPostBooksV1MylibraryReadingpositionsVolumeIdSetPositionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1MylibraryReadingpositionsVolumeIdSetPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.mylibrary
        .readingpositions(params)
        .setPosition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1MylibraryReadingpositionsVolumeIdSetPosition<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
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
    getPostBooksV1MylibraryReadingpositionsVolumeIdSetPositionMutationOptions<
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

export function getBooksV1NotificationGetQueryKey(
  options: Parameters<typeof client.books.v1.notification.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/notification/get', keyArgs] as const
}

export function getBooksV1NotificationGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.notification.get.get>>['error'], null>,
>(options: Parameters<typeof client.books.v1.notification.get.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1NotificationGetQueryKey>
  >({
    queryKey: getBooksV1NotificationGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.notification.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1NotificationGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.notification.get.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1NotificationGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.notification.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBooksV1NotificationGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBooksV1NotificationGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.notification.get.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1NotificationGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.notification.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBooksV1NotificationGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBooksV1OnboardingListCategoriesQueryKey(
  options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/onboarding/listCategories', keyArgs] as const
}

export function getBooksV1OnboardingListCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1OnboardingListCategoriesQueryKey>
  >({
    queryKey: getBooksV1OnboardingListCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.onboarding.listCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1OnboardingListCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1OnboardingListCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1OnboardingListCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1OnboardingListCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1OnboardingListCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1OnboardingListCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1OnboardingListCategoryVolumesQueryKey(
  options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/onboarding/listCategoryVolumes', keyArgs] as const
}

export function getBooksV1OnboardingListCategoryVolumesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1OnboardingListCategoryVolumesQueryKey>
  >({
    queryKey: getBooksV1OnboardingListCategoryVolumesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.onboarding.listCategoryVolumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1OnboardingListCategoryVolumes<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1OnboardingListCategoryVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1OnboardingListCategoryVolumesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1OnboardingListCategoryVolumes<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1OnboardingListCategoryVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1OnboardingListCategoryVolumesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1PersonalizedstreamGetQueryKey(
  options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/personalizedstream/get', keyArgs] as const
}

export function getBooksV1PersonalizedstreamGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1PersonalizedstreamGetQueryKey>
  >({
    queryKey: getBooksV1PersonalizedstreamGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.personalizedstream.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1PersonalizedstreamGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1PersonalizedstreamGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1PersonalizedstreamGetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1PersonalizedstreamGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1PersonalizedstreamGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1PersonalizedstreamGetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBooksV1PromoofferAcceptMutationKey() {
  return ['books', '/books/v1/promooffer/accept', 'POST'] as const
}

export function getPostBooksV1PromoofferAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.promooffer.accept.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.promooffer.accept.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.promooffer.accept.post>[0]
      options?: Parameters<typeof client.books.v1.promooffer.accept.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1PromoofferAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.promooffer.accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1PromoofferAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.promooffer.accept.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.promooffer.accept.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.promooffer.accept.post>[0]
          options?: Parameters<typeof client.books.v1.promooffer.accept.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1PromoofferAcceptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBooksV1PromoofferDismissMutationKey() {
  return ['books', '/books/v1/promooffer/dismiss', 'POST'] as const
}

export function getPostBooksV1PromoofferDismissMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.promooffer.dismiss.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.promooffer.dismiss.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[0]
      options?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1PromoofferDismissMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.promooffer.dismiss.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1PromoofferDismiss<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.promooffer.dismiss.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.promooffer.dismiss.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[0]
          options?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1PromoofferDismissMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBooksV1PromoofferGetQueryKey(
  options?: Parameters<typeof client.books.v1.promooffer.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/promooffer/get', keyArgs] as const
}

export function getBooksV1PromoofferGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>['error'], null>,
>(options?: Parameters<typeof client.books.v1.promooffer.get.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1PromoofferGetQueryKey>
  >({
    queryKey: getBooksV1PromoofferGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.promooffer.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1PromoofferGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1PromoofferGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.promooffer.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBooksV1PromoofferGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBooksV1PromoofferGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1PromoofferGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.promooffer.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBooksV1PromoofferGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBooksV1SeriesGetQueryKey(
  options: Parameters<typeof client.books.v1.series.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/series/get', keyArgs] as const
}

export function getBooksV1SeriesGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.series.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.series.get.get>>['error'], null>,
>(options: Parameters<typeof client.books.v1.series.get.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.books.v1.series.get.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1SeriesGetQueryKey>
  >({
    queryKey: getBooksV1SeriesGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.series.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1SeriesGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.series.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.series.get.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.series.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1SeriesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.series.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBooksV1SeriesGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBooksV1SeriesGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.series.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.series.get.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.series.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1SeriesGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.series.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBooksV1SeriesGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBooksV1SeriesMembershipGetQueryKey(
  options: Parameters<typeof client.books.v1.series.membership.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/series/membership/get', keyArgs] as const
}

export function getBooksV1SeriesMembershipGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.books.v1.series.membership.get.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1SeriesMembershipGetQueryKey>
  >({
    queryKey: getBooksV1SeriesMembershipGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.series.membership.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1SeriesMembershipGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1SeriesMembershipGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.series.membership.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBooksV1SeriesMembershipGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBooksV1SeriesMembershipGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1SeriesMembershipGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.series.membership.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBooksV1SeriesMembershipGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBooksV1UsersUserIdBookshelvesQueryKey(
  params: Parameters<typeof client.books.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/users/{userId}/bookshelves', params, keyArgs] as const
}

export function getBooksV1UsersUserIdBookshelvesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1UsersUserIdBookshelvesQueryKey>
  >({
    queryKey: getBooksV1UsersUserIdBookshelvesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .users(params)
        .bookshelves.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1UsersUserIdBookshelves<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1UsersUserIdBookshelvesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1UsersUserIdBookshelvesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1UsersUserIdBookshelves<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1UsersUserIdBookshelvesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1UsersUserIdBookshelvesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1UsersUserIdBookshelvesShelfQueryKey(
  params: Parameters<typeof client.books.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/users/{userId}/bookshelves/{shelf}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBooksV1UsersUserIdBookshelvesShelfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1UsersUserIdBookshelvesShelfQueryKey>
  >({
    queryKey: getBooksV1UsersUserIdBookshelvesShelfQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .users(params)
        .bookshelves(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1UsersUserIdBookshelvesShelf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1UsersUserIdBookshelvesShelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1UsersUserIdBookshelvesShelfQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1UsersUserIdBookshelvesShelf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1UsersUserIdBookshelvesShelfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1UsersUserIdBookshelvesShelfQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey(
  params: Parameters<typeof client.books.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/users/{userId}/bookshelves/{shelf}/volumes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBooksV1UsersUserIdBookshelvesShelfVolumesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey>
  >({
    queryKey: getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .users(params)
        .bookshelves(params2)
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1UsersUserIdBookshelvesShelfVolumes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1UsersUserIdBookshelvesShelfVolumesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1UsersUserIdBookshelvesShelfVolumes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1UsersUserIdBookshelvesShelfVolumesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1VolumesQueryKey(
  options: Parameters<typeof client.books.v1.volumes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes', keyArgs] as const
}

export function getBooksV1VolumesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.get>>['error'], null>,
>(options: Parameters<typeof client.books.v1.volumes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesQueryKey>
  >({
    queryKey: getBooksV1VolumesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.volumes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1Volumes<
  TData = Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBooksV1VolumesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBooksV1Volumes<
  TData = Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBooksV1VolumesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBooksV1VolumesMybooksQueryKey(
  options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/mybooks', keyArgs] as const
}

export function getBooksV1VolumesMybooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>['error'], null>,
>(options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesMybooksQueryKey>
  >({
    queryKey: getBooksV1VolumesMybooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.volumes.mybooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesMybooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesMybooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBooksV1VolumesMybooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesMybooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesMybooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBooksV1VolumesMybooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBooksV1VolumesRecommendedQueryKey(
  options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/recommended', keyArgs] as const
}

export function getBooksV1VolumesRecommendedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesRecommendedQueryKey>
  >({
    queryKey: getBooksV1VolumesRecommendedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.volumes.recommended.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesRecommended<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesRecommendedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBooksV1VolumesRecommendedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesRecommended<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesRecommendedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBooksV1VolumesRecommendedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBooksV1VolumesRecommendedRateMutationKey() {
  return ['books', '/books/v1/volumes/recommended/rate', 'POST'] as const
}

export function getPostBooksV1VolumesRecommendedRateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.rate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.recommended.rate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[0]
      options: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBooksV1VolumesRecommendedRateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.books.v1.volumes.recommended.rate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBooksV1VolumesRecommendedRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.rate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.volumes.recommended.rate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[0]
          options: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBooksV1VolumesRecommendedRateMutationOptions<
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

export function getBooksV1VolumesUseruploadedQueryKey(
  options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/useruploaded', keyArgs] as const
}

export function getBooksV1VolumesUseruploadedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesUseruploadedQueryKey>
  >({
    queryKey: getBooksV1VolumesUseruploadedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1.volumes.useruploaded.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesUseruploaded<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesUseruploadedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBooksV1VolumesUseruploadedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesUseruploaded<
  TData = Extract<
    Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesUseruploadedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBooksV1VolumesUseruploadedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdQueryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}', params, keyArgs] as const
}

export function getBooksV1VolumesVolumeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesVolumeIdQueryKey>
  >({
    queryKey: getBooksV1VolumesVolumeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .volumes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1VolumesVolumeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1VolumesVolumeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdAssociatedQueryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}/associated', params, keyArgs] as const
}

export function getBooksV1VolumesVolumeIdAssociatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesVolumeIdAssociatedQueryKey>
  >({
    queryKey: getBooksV1VolumesVolumeIdAssociatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .volumes(params)
        .associated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesVolumeIdAssociated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdAssociatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1VolumesVolumeIdAssociatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesVolumeIdAssociated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdAssociatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1VolumesVolumeIdAssociatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersLayerIdQueryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layers/{layerId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersLayerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdQueryKey>
  >({
    queryKey: getBooksV1VolumesVolumeIdLayersLayerIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .volumes(params)
        .layers(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesVolumeIdLayersLayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersLayerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesVolumeIdLayersLayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersLayerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layers/{layerId}/annotations/{annotationId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey>
  >({
    queryKey: getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .volumes(params)
        .layers(params2)
        .annotations(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryOptions<TData, TError>(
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

export function useSuspenseBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryOptions<TData, TError>(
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

export function getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layers/{layerId}/data',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersLayerIdDataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey>
  >({
    queryKey: getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .volumes(params)
        .layers(params2)
        .data.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesVolumeIdLayersLayerIdData<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersLayerIdDataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesVolumeIdLayersLayerIdData<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersLayerIdDataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layers/{layerId}/data/{annotationDataId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey>
  >({
    queryKey: getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .volumes(params)
        .layers(params2)
        .data(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryOptions<TData, TError>(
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

export function useSuspenseBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryOptions<TData, TError>(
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

export function getBooksV1VolumesVolumeIdLayersummaryQueryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}/layersummary', params, keyArgs] as const
}

export function getBooksV1VolumesVolumeIdLayersummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesVolumeIdLayersummaryQueryKey>
  >({
    queryKey: getBooksV1VolumesVolumeIdLayersummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .volumes(params)
        .layersummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesVolumeIdLayersummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesVolumeIdLayersummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layersummary/{summaryId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey>
  >({
    queryKey: getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.books.v1
        .volumes(params)
        .layersummary(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBooksV1VolumesVolumeIdLayersummarySummaryId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBooksV1VolumesVolumeIdLayersummarySummaryId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  params2: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
