import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthenticationKey() {
  return ['authentication'] as const
}

export function getCombinedSubmissionsKey() {
  return ['combined_submissions'] as const
}

export function getCombinedSubmissionsV2Key() {
  return ['combined_submissions?v=2'] as const
}

export function getCustomFilesKey() {
  return ['custom_files'] as const
}

export function getDataRequestsKey() {
  return ['data_requests'] as const
}

export function getFoldersKey() {
  return ['folders'] as const
}

export function getSubmissionsKey() {
  return ['submissions'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getTemplatesDescCachedUploadKey() {
  return ['templates?desc=cached_upload'] as const
}

export function getTemplatesDescHtmlKey() {
  return ['templates?desc=html'] as const
}

export function getUploadsKey() {
  return ['uploads'] as const
}

export function getGetAuthenticationKey() {
  return ['authentication', '/authentication'] as const
}

export function useGetAuthentication<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authentication.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authentication.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthenticationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.authentication.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthentication<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authentication.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authentication.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthenticationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.authentication.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authentication.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCombinedSubmissionsKey(
  options?: Parameters<typeof client.combined_submissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['combined_submissions', '/combined_submissions', keyArgs] as const
}

export function useGetCombinedSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.combined_submissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.combined_submissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.combined_submissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCombinedSubmissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.combined_submissions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.combined_submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCombinedSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.combined_submissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.combined_submissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.combined_submissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCombinedSubmissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.combined_submissions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.combined_submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCombinedSubmissionsKey() {
  return ['combined_submissions', '/combined_submissions', 'POST'] as const
}

export function usePostCombinedSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.combined_submissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.combined_submissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.combined_submissions.post>[0]
      options?: Parameters<typeof client.combined_submissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCombinedSubmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.combined_submissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.combined_submissions.post>[0]
        options?: Parameters<typeof client.combined_submissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.combined_submissions.post>[0]
            options?: Parameters<typeof client.combined_submissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.combined_submissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCombinedSubmissionsCombinedSubmissionIdKey(
  params: Parameters<typeof client.combined_submissions>[0],
) {
  return ['combined_submissions', '/combined_submissions/{combined_submission_id}', params] as const
}

export function useGetCombinedSubmissionsCombinedSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.combined_submissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.combined_submissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCombinedSubmissionsCombinedSubmissionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.combined_submissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCombinedSubmissionsCombinedSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.combined_submissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.combined_submissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCombinedSubmissionsCombinedSubmissionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.combined_submissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCombinedSubmissionsCombinedSubmissionIdKey() {
  return [
    'combined_submissions',
    '/combined_submissions/{combined_submission_id}',
    'DELETE',
  ] as const
}

export function useDeleteCombinedSubmissionsCombinedSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.combined_submissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCombinedSubmissionsCombinedSubmissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .combined_submissions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCombinedSubmissionsV2Key() {
  return ['combined_submissions?v=2', '/combined_submissions?v=2', 'POST'] as const
}

export function usePostCombinedSubmissionsV2<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['combined_submissions?v=2']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['combined_submissions?v=2']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['combined_submissions?v=2']['post']>[0]
      options?: Parameters<(typeof client)['combined_submissions?v=2']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCombinedSubmissionsV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['combined_submissions?v=2']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['combined_submissions?v=2']['post']>[0]
        options?: Parameters<(typeof client)['combined_submissions?v=2']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['combined_submissions?v=2']['post']>[0]
            options?: Parameters<(typeof client)['combined_submissions?v=2']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['combined_submissions?v=2'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCustomFilesKey() {
  return ['custom_files', '/custom_files', 'POST'] as const
}

export function usePostCustomFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_files.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_files.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.custom_files.post>[0]
      options?: Parameters<typeof client.custom_files.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.custom_files.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.custom_files.post>[0]
        options?: Parameters<typeof client.custom_files.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.custom_files.post>[0]
            options?: Parameters<typeof client.custom_files.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDataRequestsDataRequestIdKey(
  params: Parameters<typeof client.data_requests>[0],
) {
  return ['data_requests', '/data_requests/{data_request_id}', params] as const
}

export function useGetDataRequestsDataRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.data_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataRequestsDataRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataRequestsDataRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.data_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataRequestsDataRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDataRequestsDataRequestIdKey() {
  return ['data_requests', '/data_requests/{data_request_id}', 'PUT'] as const
}

export function usePutDataRequestsDataRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data_requests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.data_requests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.data_requests>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDataRequestsDataRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data_requests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.data_requests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.data_requests>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.data_requests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.data_requests>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.data_requests(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDataRequestsDataRequestIdTokensKey() {
  return ['data_requests', '/data_requests/{data_request_id}/tokens', 'POST'] as const
}

export function usePostDataRequestsDataRequestIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['tokens']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data_requests>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDataRequestsDataRequestIdTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data_requests>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .data_requests(params)
          .tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFoldersIndexKey(options?: Parameters<typeof client.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/', keyArgs] as const
}

export function useGetFoldersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFoldersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFoldersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFoldersIndexKey() {
  return ['folders', '/folders/', 'POST'] as const
}

export function usePostFoldersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.folders.post>[0]
      options?: Parameters<typeof client.folders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFoldersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.folders.post>[0]
        options?: Parameters<typeof client.folders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.folders.post>[0]
            options?: Parameters<typeof client.folders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFoldersFolderIdKey() {
  return ['folders', '/folders/{folder_id}', 'DELETE'] as const
}

export function useDeleteFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFoldersFolderIdMoveKey() {
  return ['folders', '/folders/{folder_id}/move', 'POST'] as const
}

export function usePostFoldersFolderIdMove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['move']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['move']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['move']['post']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['move']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFoldersFolderIdMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['move']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['move']['post']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['move']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.folders>['move']['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['move']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).move.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFoldersFolderIdRenameKey() {
  return ['folders', '/folders/{folder_id}/rename', 'POST'] as const
}

export function usePostFoldersFolderIdRename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['rename']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['rename']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['rename']['post']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['rename']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFoldersFolderIdRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.folders>['rename']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.folders>['rename']['post']>[0]
        options?: Parameters<ReturnType<typeof client.folders>['rename']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.folders>['rename']['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['rename']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.folders(params).rename.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubmissionsKey(options?: Parameters<typeof client.submissions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['submissions', '/submissions', keyArgs] as const
}

export function useGetSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.submissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.submissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubmissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.submissions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.submissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.submissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubmissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.submissions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSubmissionsBatchesKey() {
  return ['submissions', '/submissions/batches', 'POST'] as const
}

export function usePostSubmissionsBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.batches.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.submissions.batches.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.submissions.batches.post>[0]
      options?: Parameters<typeof client.submissions.batches.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubmissionsBatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.submissions.batches.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.submissions.batches.post>[0]
        options?: Parameters<typeof client.submissions.batches.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.submissions.batches.post>[0]
            options?: Parameters<typeof client.submissions.batches.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.submissions.batches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubmissionsBatchesSubmissionBatchIdKey(
  params: Parameters<typeof client.submissions.batches>[0],
  options?: Parameters<ReturnType<typeof client.submissions.batches>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['submissions', '/submissions/batches/{submission_batch_id}', params, keyArgs] as const
}

export function useGetSubmissionsBatchesSubmissionBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.submissions.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubmissionsBatchesSubmissionBatchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.submissions.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubmissionsBatchesSubmissionBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.submissions.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubmissionsBatchesSubmissionBatchIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.submissions.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubmissionsSubmissionIdKey(
  params: Parameters<typeof client.submissions>[0],
  options?: Parameters<ReturnType<typeof client.submissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['submissions', '/submissions/{submission_id}', params, keyArgs] as const
}

export function useGetSubmissionsSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.submissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubmissionsSubmissionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.submissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubmissionsSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.submissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubmissionsSubmissionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.submissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSubmissionsSubmissionIdKey() {
  return ['submissions', '/submissions/{submission_id}', 'DELETE'] as const
}

export function useDeleteSubmissionsSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.submissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.submissions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubmissionsSubmissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.submissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.submissions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.submissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.submissions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.submissions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplatesKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function useGetTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTemplatesKey() {
  return ['templates', '/templates', 'POST'] as const
}

export function usePostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.post>[0]
      options?: Parameters<typeof client.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.post>[0]
        options?: Parameters<typeof client.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.post>[0]
            options?: Parameters<typeof client.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplatesTemplateIdKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{template_id}', params] as const
}

export function useGetTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTemplatesTemplateIdKey() {
  return ['templates', '/templates/{template_id}', 'PUT'] as const
}

export function usePutTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTemplatesTemplateIdAddFieldsKey() {
  return ['templates', '/templates/{template_id}/add_fields', 'PUT'] as const
}

export function usePutTemplatesTemplateIdAddFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['add_fields']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['add_fields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTemplatesTemplateIdAddFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['add_fields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).add_fields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTemplateIdCopyKey() {
  return ['templates', '/templates/{template_id}/copy', 'POST'] as const
}

export function usePostTemplatesTemplateIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['copy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['copy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateIdCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['copy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['copy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTemplateIdMoveKey() {
  return ['templates', '/templates/{template_id}/move', 'POST'] as const
}

export function usePostTemplatesTemplateIdMove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['move']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['move']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['move']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['move']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateIdMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['move']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['move']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['move']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['move']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['move']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).move.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplatesTemplateIdSchemaKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{template_id}/schema', params] as const
}

export function useGetTemplatesTemplateIdSchema<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['schema']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdSchemaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesTemplateIdSchema<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['schema']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdSchemaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplatesTemplateIdSubmissionsKey(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['submissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{template_id}/submissions', params, keyArgs] as const
}

export function useGetTemplatesTemplateIdSubmissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['submissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdSubmissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesTemplateIdSubmissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.templates>['submissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesTemplateIdSubmissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates(params).submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTemplatesTemplateIdSubmissionsKey() {
  return ['templates', '/templates/{template_id}/submissions', 'POST'] as const
}

export function usePostTemplatesTemplateIdSubmissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateIdSubmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .templates(params)
          .submissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTemplateIdSubmissionsBatchKey() {
  return ['templates', '/templates/{template_id}/submissions/batch', 'POST'] as const
}

export function usePostTemplatesTemplateIdSubmissionsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.templates>['submissions']['batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['submissions']['batch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['submissions']['batch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTemplateIdSubmissionsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.templates>['submissions']['batch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['submissions']['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.templates>['submissions']['batch']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.templates>['submissions']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .templates(params)
          .submissions.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesDescCachedUploadKey() {
  return ['templates?desc=cached_upload', '/templates?desc=cached_upload', 'POST'] as const
}

export function usePostTemplatesDescCachedUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates?desc=cached_upload']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates?desc=cached_upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[0]
      options?: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesDescCachedUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates?desc=cached_upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[0]
        options?: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[0]
            options?: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates?desc=cached_upload'].post(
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

export function getPostTemplatesDescHtmlKey() {
  return ['templates?desc=html', '/templates?desc=html', 'POST'] as const
}

export function usePostTemplatesDescHtml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates?desc=html']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['templates?desc=html']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['templates?desc=html']['post']>[0]
      options?: Parameters<(typeof client)['templates?desc=html']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesDescHtmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['templates?desc=html']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['templates?desc=html']['post']>[0]
        options?: Parameters<(typeof client)['templates?desc=html']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['templates?desc=html']['post']>[0]
            options?: Parameters<(typeof client)['templates?desc=html']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['templates?desc=html'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUploadsPresignKey() {
  return ['uploads', '/uploads/presign'] as const
}

export function useGetUploadsPresign<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.presign.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.uploads.presign.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.uploads.presign.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUploadsPresignKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.uploads.presign.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.uploads.presign.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUploadsPresign<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.presign.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.uploads.presign.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.uploads.presign.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUploadsPresignKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.uploads.presign.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.uploads.presign.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
