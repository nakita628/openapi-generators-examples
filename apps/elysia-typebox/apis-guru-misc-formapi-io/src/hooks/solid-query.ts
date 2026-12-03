import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getAuthenticationQueryKey() {
  return ['authentication', '/authentication'] as const
}

export function getAuthenticationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.authentication.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.get>>['error'], null>,
>(options?: Parameters<typeof client.authentication.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authentication.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthenticationQueryKey>
  >({
    queryKey: getAuthenticationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authentication.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthentication<
  TData = Extract<Awaited<ReturnType<typeof client.authentication.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.authentication.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthenticationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authentication.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthenticationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCombinedSubmissionsQueryKey(
  options?: Parameters<typeof client.combined_submissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['combined_submissions', '/combined_submissions', keyArgs] as const
}

export function getCombinedSubmissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.combined_submissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.combined_submissions.get>>['error'], null>,
>(options?: Parameters<typeof client.combined_submissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.combined_submissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCombinedSubmissionsQueryKey>
  >({
    queryKey: getCombinedSubmissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.combined_submissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCombinedSubmissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.combined_submissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.combined_submissions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.combined_submissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCombinedSubmissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.combined_submissions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCombinedSubmissionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCombinedSubmissionsMutationKey() {
  return ['combined_submissions', '/combined_submissions', 'POST'] as const
}

export function getPostCombinedSubmissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.combined_submissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.combined_submissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.combined_submissions.post>[0]
      options?: Parameters<typeof client.combined_submissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCombinedSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.combined_submissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCombinedSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.combined_submissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.combined_submissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.combined_submissions.post>[0]
            options?: Parameters<typeof client.combined_submissions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCombinedSubmissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCombinedSubmissionsCombinedSubmissionIdQueryKey(
  params: Parameters<typeof client.combined_submissions>[0],
) {
  return ['combined_submissions', '/combined_submissions/{combined_submission_id}', params] as const
}

export function getCombinedSubmissionsCombinedSubmissionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.combined_submissions>[0],
  options?: Parameters<ReturnType<typeof client.combined_submissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCombinedSubmissionsCombinedSubmissionIdQueryKey>
  >({
    queryKey: getCombinedSubmissionsCombinedSubmissionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .combined_submissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCombinedSubmissionsCombinedSubmissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.combined_submissions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCombinedSubmissionsCombinedSubmissionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.combined_submissions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCombinedSubmissionsCombinedSubmissionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteCombinedSubmissionsCombinedSubmissionIdMutationKey() {
  return [
    'combined_submissions',
    '/combined_submissions/{combined_submission_id}',
    'DELETE',
  ] as const
}

export function getDeleteCombinedSubmissionsCombinedSubmissionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.combined_submissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCombinedSubmissionsCombinedSubmissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.combined_submissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteCombinedSubmissionsCombinedSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.combined_submissions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.combined_submissions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.combined_submissions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCombinedSubmissionsCombinedSubmissionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCombinedSubmissionsV2MutationKey() {
  return ['combined_submissions?v=2', '/combined_submissions?v=2', 'POST'] as const
}

export function getPostCombinedSubmissionsV2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['combined_submissions?v=2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['combined_submissions?v=2']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['combined_submissions?v=2']['post']>[0]
      options?: Parameters<(typeof client)['combined_submissions?v=2']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCombinedSubmissionsV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['combined_submissions?v=2'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCombinedSubmissionsV2<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['combined_submissions?v=2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['combined_submissions?v=2']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['combined_submissions?v=2']['post']>[0]
            options?: Parameters<(typeof client)['combined_submissions?v=2']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCombinedSubmissionsV2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCustomFilesMutationKey() {
  return ['custom_files', '/custom_files', 'POST'] as const
}

export function getPostCustomFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.custom_files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.custom_files.post>[0]
      options?: Parameters<typeof client.custom_files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.custom_files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCustomFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.custom_files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.custom_files.post>[0]
            options?: Parameters<typeof client.custom_files.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCustomFilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDataRequestsDataRequestIdQueryKey(
  params: Parameters<typeof client.data_requests>[0],
) {
  return ['data_requests', '/data_requests/{data_request_id}', params] as const
}

export function getDataRequestsDataRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data_requests>[0],
  options?: Parameters<ReturnType<typeof client.data_requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataRequestsDataRequestIdQueryKey>
  >({
    queryKey: getDataRequestsDataRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .data_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDataRequestsDataRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.data_requests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataRequestsDataRequestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data_requests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDataRequestsDataRequestIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutDataRequestsDataRequestIdMutationKey() {
  return ['data_requests', '/data_requests/{data_request_id}', 'PUT'] as const
}

export function getPutDataRequestsDataRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.data_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_requests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.data_requests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.data_requests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDataRequestsDataRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data_requests(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDataRequestsDataRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.data_requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_requests>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.data_requests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.data_requests>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDataRequestsDataRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDataRequestsDataRequestIdTokensMutationKey() {
  return ['data_requests', '/data_requests/{data_request_id}/tokens', 'POST'] as const
}

export function getPostDataRequestsDataRequestIdTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.data_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data_requests>['tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDataRequestsDataRequestIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.data_requests(params).tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDataRequestsDataRequestIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data_requests>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.data_requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data_requests>['tokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.data_requests>['tokens']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDataRequestsDataRequestIdTokensMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersIndexQueryKey(options?: Parameters<typeof client.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/', keyArgs] as const
}

export function getFoldersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersIndexQueryKey>
  >({
    queryKey: getFoldersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.folders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.folders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoldersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFoldersIndexMutationKey() {
  return ['folders', '/folders/', 'POST'] as const
}

export function getPostFoldersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.folders.post>[0]
      options?: Parameters<typeof client.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFoldersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.folders.post>[0]
            options?: Parameters<typeof client.folders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFoldersIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFoldersFolderIdMutationKey() {
  return ['folders', '/folders/{folder_id}', 'DELETE'] as const
}

export function getDeleteFoldersFolderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFoldersFolderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFoldersFolderIdMoveMutationKey() {
  return ['folders', '/folders/{folder_id}/move', 'POST'] as const
}

export function getPostFoldersFolderIdMoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['move']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['move']['post']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['move']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersFolderIdMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFoldersFolderIdMove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['move']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.folders>['move']['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['move']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFoldersFolderIdMoveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFoldersFolderIdRenameMutationKey() {
  return ['folders', '/folders/{folder_id}/rename', 'POST'] as const
}

export function getPostFoldersFolderIdRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['rename']['post']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['rename']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersFolderIdRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).rename.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFoldersFolderIdRename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.folders>['rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['rename']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.folders>['rename']['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['rename']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFoldersFolderIdRenameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSubmissionsQueryKey(options?: Parameters<typeof client.submissions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['submissions', '/submissions', keyArgs] as const
}

export function getSubmissionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.submissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.get>>['error'], null>,
>(options?: Parameters<typeof client.submissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.submissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubmissionsQueryKey>
  >({
    queryKey: getSubmissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.submissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSubmissions<
  TData = Extract<Awaited<ReturnType<typeof client.submissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.submissions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSubmissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.submissions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubmissionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSubmissionsBatchesMutationKey() {
  return ['submissions', '/submissions/batches', 'POST'] as const
}

export function getPostSubmissionsBatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.submissions.batches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.submissions.batches.post>[0]
      options?: Parameters<typeof client.submissions.batches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubmissionsBatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.submissions.batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubmissionsBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.submissions.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.submissions.batches.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.submissions.batches.post>[0]
            options?: Parameters<typeof client.submissions.batches.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubmissionsBatchesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSubmissionsBatchesSubmissionBatchIdQueryKey(
  params: Parameters<typeof client.submissions.batches>[0],
  options?: Parameters<ReturnType<typeof client.submissions.batches>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['submissions', '/submissions/batches/{submission_batch_id}', params, keyArgs] as const
}

export function getSubmissionsBatchesSubmissionBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions.batches>[0],
  options?: Parameters<ReturnType<typeof client.submissions.batches>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubmissionsBatchesSubmissionBatchIdQueryKey>
  >({
    queryKey: getSubmissionsBatchesSubmissionBatchIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.submissions
        .batches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSubmissionsBatchesSubmissionBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.submissions.batches>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.submissions.batches>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubmissionsBatchesSubmissionBatchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.submissions.batches>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubmissionsBatchesSubmissionBatchIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSubmissionsSubmissionIdQueryKey(
  params: Parameters<typeof client.submissions>[0],
  options?: Parameters<ReturnType<typeof client.submissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['submissions', '/submissions/{submission_id}', params, keyArgs] as const
}

export function getSubmissionsSubmissionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.submissions>[0],
  options?: Parameters<ReturnType<typeof client.submissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubmissionsSubmissionIdQueryKey>
  >({
    queryKey: getSubmissionsSubmissionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .submissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSubmissionsSubmissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.submissions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.submissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSubmissionsSubmissionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.submissions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubmissionsSubmissionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteSubmissionsSubmissionIdMutationKey() {
  return ['submissions', '/submissions/{submission_id}', 'DELETE'] as const
}

export function getDeleteSubmissionsSubmissionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.submissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.submissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.submissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubmissionsSubmissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.submissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSubmissionsSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.submissions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.submissions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.submissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.submissions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSubmissionsSubmissionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesQueryKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesQueryKey>
  >({
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTemplatesMutationKey() {
  return ['templates', '/templates', 'POST'] as const
}

export function getPostTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.post>[0]
      options?: Parameters<typeof client.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.post>[0]
            options?: Parameters<typeof client.templates.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTemplateIdQueryKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{template_id}', params] as const
}

export function getTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIdQueryKey>
  >({
    queryKey: getTemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutTemplatesTemplateIdMutationKey() {
  return ['templates', '/templates/{template_id}', 'PUT'] as const
}

export function getPutTemplatesTemplateIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTemplatesTemplateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutTemplatesTemplateIdAddFieldsMutationKey() {
  return ['templates', '/templates/{template_id}/add_fields', 'PUT'] as const
}

export function getPutTemplatesTemplateIdAddFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['add_fields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['add_fields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTemplatesTemplateIdAddFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).add_fields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTemplatesTemplateIdAddFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['add_fields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['add_fields']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['add_fields']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutTemplatesTemplateIdAddFieldsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesTemplateIdCopyMutationKey() {
  return ['templates', '/templates/{template_id}/copy', 'POST'] as const
}

export function getPostTemplatesTemplateIdCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTemplateIdCopy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['copy']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTemplateIdCopyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesTemplateIdMoveMutationKey() {
  return ['templates', '/templates/{template_id}/move', 'POST'] as const
}

export function getPostTemplatesTemplateIdMoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['move']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['move']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['move']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTemplateIdMove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['move']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['move']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['move']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['move']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTemplateIdMoveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTemplateIdSchemaQueryKey(
  params: Parameters<typeof client.templates>[0],
) {
  return ['templates', '/templates/{template_id}/schema', params] as const
}

export function getTemplatesTemplateIdSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['schema']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIdSchemaQueryKey>
  >({
    queryKey: getTemplatesTemplateIdSchemaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .schema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIdSchema<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['schema']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIdSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['schema']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIdSchemaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesTemplateIdSubmissionsQueryKey(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['submissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{template_id}/submissions', params, keyArgs] as const
}

export function getTemplatesTemplateIdSubmissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['submissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIdSubmissionsQueryKey>
  >({
    queryKey: getTemplatesTemplateIdSubmissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .submissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIdSubmissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIdSubmissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['submissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIdSubmissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostTemplatesTemplateIdSubmissionsMutationKey() {
  return ['templates', '/templates/{template_id}/submissions', 'POST'] as const
}

export function getPostTemplatesTemplateIdSubmissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).submissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTemplateIdSubmissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['submissions']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTemplateIdSubmissionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesTemplateIdSubmissionsBatchMutationKey() {
  return ['templates', '/templates/{template_id}/submissions/batch', 'POST'] as const
}

export function getPostTemplatesTemplateIdSubmissionsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.templates>['submissions']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['submissions']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['submissions']['batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['submissions']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTemplateIdSubmissionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).submissions.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTemplateIdSubmissionsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.templates>['submissions']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.templates>['submissions']['batch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['submissions']['batch']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.templates>['submissions']['batch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesTemplateIdSubmissionsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesDescCachedUploadMutationKey() {
  return ['templates?desc=cached_upload', '/templates?desc=cached_upload', 'POST'] as const
}

export function getPostTemplatesDescCachedUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates?desc=cached_upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates?desc=cached_upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[0]
      options?: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesDescCachedUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates?desc=cached_upload'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesDescCachedUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates?desc=cached_upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates?desc=cached_upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[0]
            options?: Parameters<(typeof client)['templates?desc=cached_upload']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesDescCachedUploadMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesDescHtmlMutationKey() {
  return ['templates?desc=html', '/templates?desc=html', 'POST'] as const
}

export function getPostTemplatesDescHtmlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates?desc=html']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['templates?desc=html']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['templates?desc=html']['post']>[0]
      options?: Parameters<(typeof client)['templates?desc=html']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesDescHtmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['templates?desc=html'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesDescHtml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['templates?desc=html']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['templates?desc=html']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['templates?desc=html']['post']>[0]
            options?: Parameters<(typeof client)['templates?desc=html']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTemplatesDescHtmlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUploadsPresignQueryKey() {
  return ['uploads', '/uploads/presign'] as const
}

export function getUploadsPresignQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.uploads.presign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.presign.get>>['error'], null>,
>(options?: Parameters<typeof client.uploads.presign.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.uploads.presign.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUploadsPresignQueryKey>
  >({
    queryKey: getUploadsPresignQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.uploads.presign.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUploadsPresign<
  TData = Extract<Awaited<ReturnType<typeof client.uploads.presign.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.presign.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.uploads.presign.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUploadsPresignQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.uploads.presign.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUploadsPresignQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
