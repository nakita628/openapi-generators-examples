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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getBooksV1DictionaryListOfflineMetadataQueryOptions(
  options: Parameters<typeof client.books.v1.dictionary.listOfflineMetadata.get>[0],
) {
  return {
    queryKey: getBooksV1DictionaryListOfflineMetadataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.dictionary.listOfflineMetadata.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1DictionaryListOfflineMetadataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBooksV1DictionaryListOfflineMetadataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.dictionary.listOfflineMetadata.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getBooksV1FamilysharingGetFamilyInfoQueryOptions(
  options?: Parameters<typeof client.books.v1.familysharing.getFamilyInfo.get>[0],
) {
  return {
    queryKey: getBooksV1FamilysharingGetFamilyInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.familysharing.getFamilyInfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1FamilysharingGetFamilyInfoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBooksV1FamilysharingGetFamilyInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.familysharing.getFamilyInfo.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getBooksV1MyconfigGetUserSettingsQueryOptions(
  options?: Parameters<typeof client.books.v1.myconfig.getUserSettings.get>[0],
) {
  return {
    queryKey: getBooksV1MyconfigGetUserSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.myconfig.getUserSettings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1MyconfigGetUserSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBooksV1MyconfigGetUserSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.myconfig.getUserSettings.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getBooksV1MylibraryAnnotationsQueryOptions(
  options?: Parameters<typeof client.books.v1.mylibrary.annotations.get>[0],
) {
  return {
    queryKey: getBooksV1MylibraryAnnotationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.mylibrary.annotations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1MylibraryAnnotationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBooksV1MylibraryAnnotationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.mylibrary.annotations.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.annotations>[0]>) {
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
      const { data, error } = await client.books.v1.mylibrary
        .annotations(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.annotations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.annotations>[0]>) {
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
        .annotations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.annotations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBooksV1MylibraryBookshelvesQueryOptions(
  options?: Parameters<typeof client.books.v1.mylibrary.bookshelves.get>[0],
) {
  return {
    queryKey: getBooksV1MylibraryBookshelvesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.mylibrary.bookshelves.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1MylibraryBookshelvesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBooksV1MylibraryBookshelvesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.mylibrary.bookshelves.get({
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

export function getBooksV1MylibraryBookshelvesShelfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}', toValue(params), keyArgs] as const
}

export function getBooksV1MylibraryBookshelvesShelfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0],
) {
  return {
    queryKey: computed(() => getBooksV1MylibraryBookshelvesShelfQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.mylibrary
        .bookshelves(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1MylibraryBookshelvesShelfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBooksV1MylibraryBookshelvesShelfQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>) {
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
        .bookshelves(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>) {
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
        .bookshelves(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>) {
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
        .bookshelves(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>) {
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
        .bookshelves(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: Parameters<
    ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/mylibrary/bookshelves/{shelf}/volumes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBooksV1MylibraryBookshelvesShelfVolumesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: Parameters<
    ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getBooksV1MylibraryBookshelvesShelfVolumesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.mylibrary
        .bookshelves(toValue(params))
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.bookshelves>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1MylibraryBookshelvesShelfVolumesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1MylibraryBookshelvesShelfVolumesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(toValue(params))
          .volumes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1MylibraryReadingpositionsVolumeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.readingpositions>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/mylibrary/readingpositions/{volumeId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBooksV1MylibraryReadingpositionsVolumeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.readingpositions>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0],
) {
  return {
    queryKey: computed(() => getBooksV1MylibraryReadingpositionsVolumeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.mylibrary
        .readingpositions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.readingpositions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1MylibraryReadingpositionsVolumeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1MylibraryReadingpositionsVolumeIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.mylibrary
          .readingpositions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.readingpositions>[0]>) {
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
        .readingpositions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.mylibrary.readingpositions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBooksV1NotificationGetQueryOptions(
  options: Parameters<typeof client.books.v1.notification.get.get>[0],
) {
  return {
    queryKey: getBooksV1NotificationGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.notification.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1NotificationGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.notification.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksV1NotificationGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.notification.get.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1OnboardingListCategoriesQueryKey(
  options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/onboarding/listCategories', keyArgs] as const
}

export function getBooksV1OnboardingListCategoriesQueryOptions(
  options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0],
) {
  return {
    queryKey: getBooksV1OnboardingListCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.onboarding.listCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1OnboardingListCategoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBooksV1OnboardingListCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.onboarding.listCategories.get({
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

export function getBooksV1OnboardingListCategoryVolumesQueryKey(
  options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/onboarding/listCategoryVolumes', keyArgs] as const
}

export function getBooksV1OnboardingListCategoryVolumesQueryOptions(
  options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0],
) {
  return {
    queryKey: getBooksV1OnboardingListCategoryVolumesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.onboarding.listCategoryVolumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1OnboardingListCategoryVolumesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBooksV1OnboardingListCategoryVolumesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.onboarding.listCategoryVolumes.get({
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

export function getBooksV1PersonalizedstreamGetQueryKey(
  options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/personalizedstream/get', keyArgs] as const
}

export function getBooksV1PersonalizedstreamGetQueryOptions(
  options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0],
) {
  return {
    queryKey: getBooksV1PersonalizedstreamGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.personalizedstream.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1PersonalizedstreamGetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBooksV1PersonalizedstreamGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.personalizedstream.get.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getBooksV1PromoofferGetQueryOptions(
  options?: Parameters<typeof client.books.v1.promooffer.get.get>[0],
) {
  return {
    queryKey: getBooksV1PromoofferGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.promooffer.get.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1PromoofferGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.promooffer.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksV1PromoofferGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.promooffer.get.get({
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

export function getBooksV1SeriesGetQueryKey(
  options: Parameters<typeof client.books.v1.series.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/series/get', keyArgs] as const
}

export function getBooksV1SeriesGetQueryOptions(
  options: Parameters<typeof client.books.v1.series.get.get>[0],
) {
  return {
    queryKey: getBooksV1SeriesGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.series.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.series.get.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.series.get.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1SeriesGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.series.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksV1SeriesGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.series.get.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1SeriesMembershipGetQueryKey(
  options: Parameters<typeof client.books.v1.series.membership.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/series/membership/get', keyArgs] as const
}

export function getBooksV1SeriesMembershipGetQueryOptions(
  options: Parameters<typeof client.books.v1.series.membership.get.get>[0],
) {
  return {
    queryKey: getBooksV1SeriesMembershipGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.series.membership.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1SeriesMembershipGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.series.membership.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksV1SeriesMembershipGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.series.membership.get.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1UsersUserIdBookshelvesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/users/{userId}/bookshelves', toValue(params), keyArgs] as const
}

export function getBooksV1UsersUserIdBookshelvesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0],
) {
  return {
    queryKey: computed(() => getBooksV1UsersUserIdBookshelvesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .users(toValue(params))
        .bookshelves.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1UsersUserIdBookshelvesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBooksV1UsersUserIdBookshelvesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .users(toValue(params))
          .bookshelves.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1UsersUserIdBookshelvesShelfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/users/{userId}/bookshelves/{shelf}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBooksV1UsersUserIdBookshelvesShelfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBooksV1UsersUserIdBookshelvesShelfQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .users(toValue(params))
        .bookshelves(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1UsersUserIdBookshelvesShelfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1UsersUserIdBookshelvesShelfQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .users(toValue(params))
          .bookshelves(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/users/{userId}/bookshelves/{shelf}/volumes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBooksV1UsersUserIdBookshelvesShelfVolumesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .users(toValue(params))
        .bookshelves(toValue(params2))
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.books.v1.users>['bookshelves']
                >['volumes']['get']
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
                  ReturnType<typeof client.books.v1.users>['bookshelves']
                >['volumes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1UsersUserIdBookshelvesShelfVolumesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .users(toValue(params))
          .bookshelves(toValue(params2))
          .volumes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getBooksV1VolumesQueryOptions(
  options: Parameters<typeof client.books.v1.volumes.get>[0],
) {
  return {
    queryKey: getBooksV1VolumesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.volumes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBooksV1Volumes<
  TData = Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
          ReturnType<typeof getBooksV1VolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.books.v1.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksV1VolumesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.volumes.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1VolumesMybooksQueryKey(
  options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/mybooks', keyArgs] as const
}

export function getBooksV1VolumesMybooksQueryOptions(
  options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0],
) {
  return {
    queryKey: getBooksV1VolumesMybooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.volumes.mybooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesMybooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksV1VolumesMybooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.volumes.mybooks.get({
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

export function getBooksV1VolumesRecommendedQueryKey(
  options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/recommended', keyArgs] as const
}

export function getBooksV1VolumesRecommendedQueryOptions(
  options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0],
) {
  return {
    queryKey: getBooksV1VolumesRecommendedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.volumes.recommended.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesRecommendedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksV1VolumesRecommendedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.volumes.recommended.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getBooksV1VolumesUseruploadedQueryOptions(
  options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0],
) {
  return {
    queryKey: getBooksV1VolumesUseruploadedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1.volumes.useruploaded.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesUseruploadedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBooksV1VolumesUseruploadedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1.volumes.useruploaded.get({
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

export function getBooksV1VolumesVolumeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}', toValue(params), keyArgs] as const
}

export function getBooksV1VolumesVolumeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0],
) {
  return {
    queryKey: computed(() => getBooksV1VolumesVolumeIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .volumes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesVolumeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBooksV1VolumesVolumeIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .volumes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdAssociatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}/associated', toValue(params), keyArgs] as const
}

export function getBooksV1VolumesVolumeIdAssociatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0],
) {
  return {
    queryKey: computed(() => getBooksV1VolumesVolumeIdAssociatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .volumes(toValue(params))
        .associated.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesVolumeIdAssociatedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBooksV1VolumesVolumeIdAssociatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .volumes(toValue(params))
          .associated.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersLayerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layers/{layerId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersLayerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBooksV1VolumesVolumeIdLayersLayerIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .volumes(toValue(params))
        .layers(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1VolumesVolumeIdLayersLayerIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .volumes(toValue(params))
          .layers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .volumes(toValue(params))
        .layers(toValue(params2))
        .annotations(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .volumes(toValue(params))
          .layers(toValue(params2))
          .annotations(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layers/{layerId}/data',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersLayerIdDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .volumes(toValue(params))
        .layers(toValue(params2))
        .data.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1VolumesVolumeIdLayersLayerIdDataQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .volumes(toValue(params))
          .layers(toValue(params2))
          .data.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layers/{layerId}/data/{annotationDataId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .volumes(toValue(params))
        .layers(toValue(params2))
        .data(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.books.v1.volumes>['layers']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .volumes(toValue(params))
          .layers(toValue(params2))
          .data(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}/layersummary', toValue(params), keyArgs] as const
}

export function getBooksV1VolumesVolumeIdLayersummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0],
) {
  return {
    queryKey: computed(() => getBooksV1VolumesVolumeIdLayersummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .volumes(toValue(params))
        .layersummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesVolumeIdLayersummaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1VolumesVolumeIdLayersummaryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .volumes(toValue(params))
          .layersummary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'books',
    '/books/v1/volumes/{volumeId}/layersummary/{summaryId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.books.v1
        .volumes(toValue(params))
        .layersummary(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.books.v1.volumes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getBooksV1VolumesVolumeIdLayersummarySummaryIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.books.v1
          .volumes(toValue(params))
          .layersummary(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
