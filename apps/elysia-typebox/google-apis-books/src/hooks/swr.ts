import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBooksKey() {
  return ['books'] as const
}

export function getPostBooksV1CloudloadingAddBookKey() {
  return ['books', '/books/v1/cloudloading/addBook', 'POST'] as const
}

export function usePostBooksV1CloudloadingAddBook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.addBook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.cloudloading.addBook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[0]
      options?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1CloudloadingAddBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.cloudloading.addBook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[0]
        options?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[0]
            options?: Parameters<typeof client.books.v1.cloudloading.addBook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.cloudloading.addBook.post(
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

export function getPostBooksV1CloudloadingDeleteBookKey() {
  return ['books', '/books/v1/cloudloading/deleteBook', 'POST'] as const
}

export function usePostBooksV1CloudloadingDeleteBook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.deleteBook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.cloudloading.deleteBook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[0]
      options: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1CloudloadingDeleteBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.cloudloading.deleteBook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[0]
        options: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[0]
            options: Parameters<typeof client.books.v1.cloudloading.deleteBook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.cloudloading.deleteBook.post(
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

export function getPostBooksV1CloudloadingUpdateBookKey() {
  return ['books', '/books/v1/cloudloading/updateBook', 'POST'] as const
}

export function usePostBooksV1CloudloadingUpdateBook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.cloudloading.updateBook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.cloudloading.updateBook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[0]
      options?: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1CloudloadingUpdateBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.cloudloading.updateBook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[0]
        options?: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[0]
            options?: Parameters<typeof client.books.v1.cloudloading.updateBook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.cloudloading.updateBook.post(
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

export function getGetBooksV1DictionaryListOfflineMetadataKey(
  options: Parameters<typeof client.books.v1.dictionary.listOfflineMetadata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/dictionary/listOfflineMetadata', keyArgs] as const
}

export function useGetBooksV1DictionaryListOfflineMetadata<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.dictionary.listOfflineMetadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1DictionaryListOfflineMetadataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.books.v1.dictionary.listOfflineMetadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1DictionaryListOfflineMetadata<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.dictionary.listOfflineMetadata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1DictionaryListOfflineMetadataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.dictionary.listOfflineMetadata.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.books.v1.dictionary.listOfflineMetadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1FamilysharingGetFamilyInfoKey(
  options?: Parameters<typeof client.books.v1.familysharing.getFamilyInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/familysharing/getFamilyInfo', keyArgs] as const
}

export function useGetBooksV1FamilysharingGetFamilyInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.familysharing.getFamilyInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1FamilysharingGetFamilyInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.familysharing.getFamilyInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1FamilysharingGetFamilyInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.familysharing.getFamilyInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1FamilysharingGetFamilyInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.familysharing.getFamilyInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.familysharing.getFamilyInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBooksV1FamilysharingShareKey() {
  return ['books', '/books/v1/familysharing/share', 'POST'] as const
}

export function usePostBooksV1FamilysharingShare<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.share.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.familysharing.share.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.familysharing.share.post>[0]
      options?: Parameters<typeof client.books.v1.familysharing.share.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1FamilysharingShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.familysharing.share.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.familysharing.share.post>[0]
        options?: Parameters<typeof client.books.v1.familysharing.share.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.familysharing.share.post>[0]
            options?: Parameters<typeof client.books.v1.familysharing.share.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.familysharing.share.post(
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

export function getPostBooksV1FamilysharingUnshareKey() {
  return ['books', '/books/v1/familysharing/unshare', 'POST'] as const
}

export function usePostBooksV1FamilysharingUnshare<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.familysharing.unshare.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.familysharing.unshare.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.familysharing.unshare.post>[0]
      options?: Parameters<typeof client.books.v1.familysharing.unshare.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1FamilysharingUnshareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.familysharing.unshare.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.familysharing.unshare.post>[0]
        options?: Parameters<typeof client.books.v1.familysharing.unshare.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.familysharing.unshare.post>[0]
            options?: Parameters<typeof client.books.v1.familysharing.unshare.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.familysharing.unshare.post(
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

export function getGetBooksV1MyconfigGetUserSettingsKey(
  options?: Parameters<typeof client.books.v1.myconfig.getUserSettings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/myconfig/getUserSettings', keyArgs] as const
}

export function useGetBooksV1MyconfigGetUserSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.myconfig.getUserSettings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MyconfigGetUserSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.myconfig.getUserSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1MyconfigGetUserSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.myconfig.getUserSettings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MyconfigGetUserSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.myconfig.getUserSettings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.myconfig.getUserSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBooksV1MyconfigReleaseDownloadAccessKey() {
  return ['books', '/books/v1/myconfig/releaseDownloadAccess', 'POST'] as const
}

export function usePostBooksV1MyconfigReleaseDownloadAccess<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.releaseDownloadAccess.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.releaseDownloadAccess.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[0]
      options: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MyconfigReleaseDownloadAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.myconfig.releaseDownloadAccess.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[0]
        options: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[0]
            options: Parameters<typeof client.books.v1.myconfig.releaseDownloadAccess.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.myconfig.releaseDownloadAccess.post(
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

export function getPostBooksV1MyconfigRequestAccessKey() {
  return ['books', '/books/v1/myconfig/requestAccess', 'POST'] as const
}

export function usePostBooksV1MyconfigRequestAccess<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.requestAccess.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.requestAccess.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[0]
      options: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MyconfigRequestAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.myconfig.requestAccess.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[0]
        options: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[0]
            options: Parameters<typeof client.books.v1.myconfig.requestAccess.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.myconfig.requestAccess.post(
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

export function getPostBooksV1MyconfigSyncVolumeLicensesKey() {
  return ['books', '/books/v1/myconfig/syncVolumeLicenses', 'POST'] as const
}

export function usePostBooksV1MyconfigSyncVolumeLicenses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.syncVolumeLicenses.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.syncVolumeLicenses.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[0]
      options: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MyconfigSyncVolumeLicensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.myconfig.syncVolumeLicenses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[0]
        options: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[0]
            options: Parameters<typeof client.books.v1.myconfig.syncVolumeLicenses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.myconfig.syncVolumeLicenses.post(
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

export function getPostBooksV1MyconfigUpdateUserSettingsKey() {
  return ['books', '/books/v1/myconfig/updateUserSettings', 'POST'] as const
}

export function usePostBooksV1MyconfigUpdateUserSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.myconfig.updateUserSettings.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.myconfig.updateUserSettings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[0]
      options?: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MyconfigUpdateUserSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.myconfig.updateUserSettings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[0]
        options?: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[0]
            options?: Parameters<typeof client.books.v1.myconfig.updateUserSettings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.myconfig.updateUserSettings.post(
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

export function getGetBooksV1MylibraryAnnotationsKey(
  options?: Parameters<typeof client.books.v1.mylibrary.annotations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/annotations', keyArgs] as const
}

export function useGetBooksV1MylibraryAnnotations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.mylibrary.annotations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryAnnotationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary.annotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1MylibraryAnnotations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.mylibrary.annotations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryAnnotationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary.annotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBooksV1MylibraryAnnotationsKey() {
  return ['books', '/books/v1/mylibrary/annotations', 'POST'] as const
}

export function usePostBooksV1MylibraryAnnotations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.books.v1.mylibrary.annotations.post>[0]
      options?: Parameters<typeof client.books.v1.mylibrary.annotations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MylibraryAnnotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.books.v1.mylibrary.annotations.post>[0]
        options?: Parameters<typeof client.books.v1.mylibrary.annotations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.books.v1.mylibrary.annotations.post>[0]
            options?: Parameters<typeof client.books.v1.mylibrary.annotations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary.annotations.post(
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

export function getPostBooksV1MylibraryAnnotationsSummaryKey() {
  return ['books', '/books/v1/mylibrary/annotations/summary', 'POST'] as const
}

export function usePostBooksV1MylibraryAnnotationsSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.summary.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.summary.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[0]
      options: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MylibraryAnnotationsSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.mylibrary.annotations.summary.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[0]
        options: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[0]
            options: Parameters<typeof client.books.v1.mylibrary.annotations.summary.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary.annotations.summary.post(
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

export function getPutBooksV1MylibraryAnnotationsAnnotationIdKey() {
  return ['books', '/books/v1/mylibrary/annotations/{annotationId}', 'PUT'] as const
}

export function usePutBooksV1MylibraryAnnotationsAnnotationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.annotations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBooksV1MylibraryAnnotationsAnnotationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary
          .annotations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBooksV1MylibraryAnnotationsAnnotationIdKey() {
  return ['books', '/books/v1/mylibrary/annotations/{annotationId}', 'DELETE'] as const
}

export function useDeleteBooksV1MylibraryAnnotationsAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.annotations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBooksV1MylibraryAnnotationsAnnotationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.books.v1.mylibrary.annotations>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary
          .annotations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBooksV1MylibraryBookshelvesKey(
  options?: Parameters<typeof client.books.v1.mylibrary.bookshelves.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/bookshelves', keyArgs] as const
}

export function useGetBooksV1MylibraryBookshelves<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.mylibrary.bookshelves.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryBookshelvesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary.bookshelves.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1MylibraryBookshelves<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.mylibrary.bookshelves.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryBookshelvesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.mylibrary.bookshelves.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary.bookshelves.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1MylibraryBookshelvesShelfKey(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}', params, keyArgs] as const
}

export function useGetBooksV1MylibraryBookshelvesShelf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryBookshelvesShelfKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1MylibraryBookshelvesShelf<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryBookshelvesShelfKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBooksV1MylibraryBookshelvesShelfAddVolumeKey() {
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/addVolume', 'POST'] as const
}

export function usePostBooksV1MylibraryBookshelvesShelfAddVolume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MylibraryBookshelvesShelfAddVolumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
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
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['addVolume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(params)
          .addVolume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBooksV1MylibraryBookshelvesShelfClearVolumesKey() {
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/clearVolumes', 'POST'] as const
}

export function usePostBooksV1MylibraryBookshelvesShelfClearVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MylibraryBookshelvesShelfClearVolumesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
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
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['clearVolumes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(params)
          .clearVolumes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBooksV1MylibraryBookshelvesShelfMoveVolumeKey() {
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/moveVolume', 'POST'] as const
}

export function usePostBooksV1MylibraryBookshelvesShelfMoveVolume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MylibraryBookshelvesShelfMoveVolumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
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
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['moveVolume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(params)
          .moveVolume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBooksV1MylibraryBookshelvesShelfRemoveVolumeKey() {
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/removeVolume', 'POST'] as const
}

export function usePostBooksV1MylibraryBookshelvesShelfRemoveVolume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MylibraryBookshelvesShelfRemoveVolumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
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
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.books.v1.mylibrary.bookshelves>['removeVolume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(params)
          .removeVolume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBooksV1MylibraryBookshelvesShelfVolumesKey(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: Parameters<
    ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/bookshelves/{shelf}/volumes', params, keyArgs] as const
}

export function useGetBooksV1MylibraryBookshelvesShelfVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryBookshelvesShelfVolumesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(params)
          .volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1MylibraryBookshelvesShelfVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.bookshelves>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryBookshelvesShelfVolumesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.books.v1.mylibrary.bookshelves>['volumes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary
          .bookshelves(params)
          .volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1MylibraryReadingpositionsVolumeIdKey(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/mylibrary/readingpositions/{volumeId}', params, keyArgs] as const
}

export function useGetBooksV1MylibraryReadingpositionsVolumeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryReadingpositionsVolumeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary
          .readingpositions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1MylibraryReadingpositionsVolumeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1MylibraryReadingpositionsVolumeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.mylibrary.readingpositions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.mylibrary
          .readingpositions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBooksV1MylibraryReadingpositionsVolumeIdSetPositionKey() {
  return ['books', '/books/v1/mylibrary/readingpositions/{volumeId}/setPosition', 'POST'] as const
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
>(
  params: Parameters<typeof client.books.v1.mylibrary.readingpositions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1MylibraryReadingpositionsVolumeIdSetPositionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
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
              ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.books.v1.mylibrary.readingpositions>['setPosition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.mylibrary
          .readingpositions(params)
          .setPosition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBooksV1NotificationGetKey(
  options: Parameters<typeof client.books.v1.notification.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/notification/get', keyArgs] as const
}

export function useGetBooksV1NotificationGet<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.notification.get.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.notification.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1NotificationGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.notification.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1NotificationGet<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.notification.get.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.notification.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1NotificationGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.notification.get.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.notification.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1OnboardingListCategoriesKey(
  options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/onboarding/listCategories', keyArgs] as const
}

export function useGetBooksV1OnboardingListCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1OnboardingListCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.onboarding.listCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1OnboardingListCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.onboarding.listCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1OnboardingListCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.onboarding.listCategories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.onboarding.listCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1OnboardingListCategoryVolumesKey(
  options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/onboarding/listCategoryVolumes', keyArgs] as const
}

export function useGetBooksV1OnboardingListCategoryVolumes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1OnboardingListCategoryVolumesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.books.v1.onboarding.listCategoryVolumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1OnboardingListCategoryVolumes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.onboarding.listCategoryVolumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1OnboardingListCategoryVolumesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.onboarding.listCategoryVolumes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.books.v1.onboarding.listCategoryVolumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1PersonalizedstreamGetKey(
  options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/personalizedstream/get', keyArgs] as const
}

export function useGetBooksV1PersonalizedstreamGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1PersonalizedstreamGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.personalizedstream.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1PersonalizedstreamGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.personalizedstream.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1PersonalizedstreamGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.personalizedstream.get.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.personalizedstream.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBooksV1PromoofferAcceptKey() {
  return ['books', '/books/v1/promooffer/accept', 'POST'] as const
}

export function usePostBooksV1PromoofferAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.promooffer.accept.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.promooffer.accept.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.promooffer.accept.post>[0]
      options?: Parameters<typeof client.books.v1.promooffer.accept.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1PromoofferAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.promooffer.accept.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.promooffer.accept.post>[0]
        options?: Parameters<typeof client.books.v1.promooffer.accept.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.promooffer.accept.post>[0]
            options?: Parameters<typeof client.books.v1.promooffer.accept.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.promooffer.accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBooksV1PromoofferDismissKey() {
  return ['books', '/books/v1/promooffer/dismiss', 'POST'] as const
}

export function usePostBooksV1PromoofferDismiss<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.promooffer.dismiss.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.promooffer.dismiss.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[0]
      options?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1PromoofferDismissKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.promooffer.dismiss.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[0]
        options?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[0]
            options?: Parameters<typeof client.books.v1.promooffer.dismiss.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.promooffer.dismiss.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBooksV1PromoofferGetKey(
  options?: Parameters<typeof client.books.v1.promooffer.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/promooffer/get', keyArgs] as const
}

export function useGetBooksV1PromoofferGet<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.promooffer.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1PromoofferGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.promooffer.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1PromoofferGet<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.promooffer.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1PromoofferGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.promooffer.get.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.promooffer.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1SeriesGetKey(
  options: Parameters<typeof client.books.v1.series.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/series/get', keyArgs] as const
}

export function useGetBooksV1SeriesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.series.get.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.books.v1.series.get.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.series.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1SeriesGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.books.v1.series.get.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.series.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1SeriesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.series.get.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.books.v1.series.get.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.series.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1SeriesGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.books.v1.series.get.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.series.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1SeriesMembershipGetKey(
  options: Parameters<typeof client.books.v1.series.membership.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/series/membership/get', keyArgs] as const
}

export function useGetBooksV1SeriesMembershipGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.series.membership.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1SeriesMembershipGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.series.membership.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1SeriesMembershipGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.series.membership.get.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1SeriesMembershipGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.series.membership.get.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.series.membership.get.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1UsersUserIdBookshelvesKey(
  params: Parameters<typeof client.books.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/users/{userId}/bookshelves', params, keyArgs] as const
}

export function useGetBooksV1UsersUserIdBookshelves<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1UsersUserIdBookshelvesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.users(params).bookshelves.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1UsersUserIdBookshelves<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1UsersUserIdBookshelvesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.users(params).bookshelves.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1UsersUserIdBookshelvesShelfKey(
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

export function useGetBooksV1UsersUserIdBookshelvesShelf<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1UsersUserIdBookshelvesShelfKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .users(params)
          .bookshelves(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1UsersUserIdBookshelvesShelf<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1UsersUserIdBookshelvesShelfKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .users(params)
          .bookshelves(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1UsersUserIdBookshelvesShelfVolumesKey(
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

export function useGetBooksV1UsersUserIdBookshelvesShelfVolumes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1UsersUserIdBookshelvesShelfVolumesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .users(params)
          .bookshelves(params2)
          .volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1UsersUserIdBookshelvesShelfVolumes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1UsersUserIdBookshelvesShelfVolumesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.users>['bookshelves']>['volumes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .users(params)
          .bookshelves(params2)
          .volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesKey(
  options: Parameters<typeof client.books.v1.volumes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes', keyArgs] as const
}

export function useGetBooksV1Volumes<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.volumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1Volumes<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.books.v1.volumes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.books.v1.volumes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesMybooksKey(
  options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/mybooks', keyArgs] as const
}

export function useGetBooksV1VolumesMybooks<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesMybooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes.mybooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesMybooks<
  TError = Exclude<Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.volumes.mybooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesMybooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.volumes.mybooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes.mybooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesRecommendedKey(
  options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/recommended', keyArgs] as const
}

export function useGetBooksV1VolumesRecommended<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesRecommendedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes.recommended.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesRecommended<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.volumes.recommended.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesRecommendedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.volumes.recommended.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes.recommended.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBooksV1VolumesRecommendedRateKey() {
  return ['books', '/books/v1/volumes/recommended/rate', 'POST'] as const
}

export function usePostBooksV1VolumesRecommendedRate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.recommended.rate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.recommended.rate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[0]
      options: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBooksV1VolumesRecommendedRateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.volumes.recommended.rate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[0]
        options: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[0]
            options: Parameters<typeof client.books.v1.volumes.recommended.rate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.books.v1.volumes.recommended.rate.post(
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

export function getGetBooksV1VolumesUseruploadedKey(
  options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/useruploaded', keyArgs] as const
}

export function useGetBooksV1VolumesUseruploaded<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesUseruploadedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes.useruploaded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesUseruploaded<
  TError = Exclude<
    Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.books.v1.volumes.useruploaded.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesUseruploadedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.books.v1.volumes.useruploaded.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes.useruploaded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesVolumeIdKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}', params, keyArgs] as const
}

export function useGetBooksV1VolumesVolumeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesVolumeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesVolumeIdAssociatedKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}/associated', params, keyArgs] as const
}

export function useGetBooksV1VolumesVolumeIdAssociated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdAssociatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes(params).associated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesVolumeIdAssociated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['associated']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdAssociatedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['associated']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1.volumes(params).associated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesVolumeIdLayersLayerIdKey(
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

export function useGetBooksV1VolumesVolumeIdLayersLayerId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersLayerIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesVolumeIdLayersLayerId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersLayerIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdKey(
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

export function useGetBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layers(params2)
          .annotations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['annotations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layers(params2)
          .annotations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesVolumeIdLayersLayerIdDataKey(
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

export function useGetBooksV1VolumesVolumeIdLayersLayerIdData<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersLayerIdDataKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layers(params2)
          .data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesVolumeIdLayersLayerIdData<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersLayerIdDataKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layers(params2)
          .data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdKey(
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

export function useGetBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layers(params2)
          .data(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.books.v1.volumes>['layers']>['data']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layers(params2)
          .data(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesVolumeIdLayersummaryKey(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['books', '/books/v1/volumes/{volumeId}/layersummary', params, keyArgs] as const
}

export function useGetBooksV1VolumesVolumeIdLayersummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layersummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesVolumeIdLayersummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.books.v1.volumes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersummaryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layersummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBooksV1VolumesVolumeIdLayersummarySummaryIdKey(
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

export function useGetBooksV1VolumesVolumeIdLayersummarySummaryId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersummarySummaryIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layersummary(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBooksV1VolumesVolumeIdLayersummarySummaryId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBooksV1VolumesVolumeIdLayersummarySummaryIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.books.v1.volumes>['layersummary']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.books.v1
          .volumes(params)
          .layersummary(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
