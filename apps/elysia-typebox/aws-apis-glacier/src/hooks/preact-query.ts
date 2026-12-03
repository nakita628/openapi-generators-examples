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

export function getAccountIdKey() {
  return ['{accountId}'] as const
}

export function getAccountIdVaultsVaultNameMultipartUploadsUploadIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/multipart-uploads/{uploadId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAccountIdVaultsVaultNameMultipartUploadsUploadIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameMultipartUploadsUploadIdQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameMultipartUploadsUploadIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['multipart-uploads'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameMultipartUploadsUploadId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameMultipartUploadsUploadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameMultipartUploadsUploadIdQueryOptions<TData, TError>(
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

export function useSuspenseAccountIdVaultsVaultNameMultipartUploadsUploadId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameMultipartUploadsUploadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameMultipartUploadsUploadIdQueryOptions<TData, TError>(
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

export function getPutAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/multipart-uploads/{uploadId}',
    'PUT',
  ] as const
}

export function getPutAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['multipart-uploads'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountIdVaultsVaultNameMultipartUploadsUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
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
  const mutationDefaults = getPutAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/multipart-uploads/{uploadId}',
    'POST',
  ] as const
}

export function getPostAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['multipart-uploads'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdVaultsVaultNameMultipartUploadsUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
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
  const mutationDefaults = getPostAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/multipart-uploads/{uploadId}',
    'DELETE',
  ] as const
}

export function getDeleteAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['multipart-uploads'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountIdVaultsVaultNameMultipartUploadsUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
            >['delete']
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
  const mutationDefaults = getDeleteAccountIdVaultsVaultNameMultipartUploadsUploadIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdVaultsVaultNameLockPolicyQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/lock-policy', params, params2] as const
}

export function getAccountIdVaultsVaultNameLockPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameLockPolicyQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameLockPolicyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['lock-policy'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameLockPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameLockPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameLockPolicyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdVaultsVaultNameLockPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameLockPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameLockPolicyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountIdVaultsVaultNameLockPolicyMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/lock-policy', 'POST'] as const
}

export function getPostAccountIdVaultsVaultNameLockPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdVaultsVaultNameLockPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['lock-policy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdVaultsVaultNameLockPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']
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
  const mutationDefaults = getPostAccountIdVaultsVaultNameLockPolicyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountIdVaultsVaultNameLockPolicyMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/lock-policy', 'DELETE'] as const
}

export function getDeleteAccountIdVaultsVaultNameLockPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIdVaultsVaultNameLockPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['lock-policy'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountIdVaultsVaultNameLockPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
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
  const mutationDefaults = getDeleteAccountIdVaultsVaultNameLockPolicyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountIdVaultsVaultNameTagsOperationAddMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/tags#operation=add', 'POST'] as const
}

export function getPostAccountIdVaultsVaultNameTagsOperationAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdVaultsVaultNameTagsOperationAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['tags#operation=add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdVaultsVaultNameTagsOperationAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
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
  const mutationDefaults = getPostAccountIdVaultsVaultNameTagsOperationAddMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountIdVaultsVaultNameLockPolicyLockIdMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/lock-policy/{lockId}', 'POST'] as const
}

export function getPostAccountIdVaultsVaultNameLockPolicyLockIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdVaultsVaultNameLockPolicyLockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['lock-policy'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdVaultsVaultNameLockPolicyLockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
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
  const mutationDefaults = getPostAccountIdVaultsVaultNameLockPolicyLockIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdVaultsVaultNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}', params, params2] as const
}

export function getAccountIdVaultsVaultNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdVaultsVaultName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountIdVaultsVaultNameMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}', 'PUT'] as const
}

export function getPutAccountIdVaultsVaultNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountIdVaultsVaultNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).vaults(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountIdVaultsVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountIdVaultsVaultNameMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountIdVaultsVaultNameMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}', 'DELETE'] as const
}

export function getDeleteAccountIdVaultsVaultNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIdVaultsVaultNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).vaults(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountIdVaultsVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountIdVaultsVaultNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountIdVaultsVaultNameArchivesArchiveIdMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/archives/{archiveId}', 'DELETE'] as const
}

export function getDeleteAccountIdVaultsVaultNameArchivesArchiveIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIdVaultsVaultNameArchivesArchiveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        .archives(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountIdVaultsVaultNameArchivesArchiveId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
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
  const mutationDefaults = getDeleteAccountIdVaultsVaultNameArchivesArchiveIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdVaultsVaultNameAccessPolicyQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/access-policy', params, params2] as const
}

export function getAccountIdVaultsVaultNameAccessPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameAccessPolicyQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameAccessPolicyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['access-policy'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameAccessPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameAccessPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameAccessPolicyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdVaultsVaultNameAccessPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameAccessPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameAccessPolicyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountIdVaultsVaultNameAccessPolicyMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/access-policy', 'PUT'] as const
}

export function getPutAccountIdVaultsVaultNameAccessPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountIdVaultsVaultNameAccessPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['access-policy'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountIdVaultsVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']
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
  const mutationDefaults = getPutAccountIdVaultsVaultNameAccessPolicyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountIdVaultsVaultNameAccessPolicyMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/access-policy', 'DELETE'] as const
}

export function getDeleteAccountIdVaultsVaultNameAccessPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIdVaultsVaultNameAccessPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['access-policy'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountIdVaultsVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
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
  const mutationDefaults = getDeleteAccountIdVaultsVaultNameAccessPolicyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdVaultsVaultNameNotificationConfigurationQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/notification-configuration',
    params,
    params2,
  ] as const
}

export function getAccountIdVaultsVaultNameNotificationConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameNotificationConfigurationQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameNotificationConfigurationQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['notification-configuration'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameNotificationConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameNotificationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameNotificationConfigurationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdVaultsVaultNameNotificationConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameNotificationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameNotificationConfigurationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountIdVaultsVaultNameNotificationConfigurationMutationKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/notification-configuration',
    'PUT',
  ] as const
}

export function getPutAccountIdVaultsVaultNameNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountIdVaultsVaultNameNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['notification-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountIdVaultsVaultNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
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
  const mutationDefaults = getPutAccountIdVaultsVaultNameNotificationConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountIdVaultsVaultNameNotificationConfigurationMutationKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/notification-configuration',
    'DELETE',
  ] as const
}

export function getDeleteAccountIdVaultsVaultNameNotificationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIdVaultsVaultNameNotificationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['notification-configuration'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountIdVaultsVaultNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client>['vaults']
              >['notification-configuration']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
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
    getDeleteAccountIdVaultsVaultNameNotificationConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdVaultsVaultNameJobsJobIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>[0],
) {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/jobs/{jobId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountIdVaultsVaultNameJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameJobsJobIdQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameJobsJobIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        .jobs(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameJobsJobIdQueryOptions<TData, TError>(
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

export function useSuspenseAccountIdVaultsVaultNameJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameJobsJobIdQueryOptions<TData, TError>(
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

export function getAccountIdPoliciesDataRetrievalQueryKey(params: Parameters<typeof client>[0]) {
  return ['{accountId}', '/{accountId}/policies/data-retrieval', params] as const
}

export function getAccountIdPoliciesDataRetrievalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdPoliciesDataRetrievalQueryKey>
  >({
    queryKey: getAccountIdPoliciesDataRetrievalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).policies['data-retrieval'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdPoliciesDataRetrieval<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdPoliciesDataRetrievalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdPoliciesDataRetrievalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdPoliciesDataRetrieval<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdPoliciesDataRetrievalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdPoliciesDataRetrievalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountIdPoliciesDataRetrievalMutationKey() {
  return ['{accountId}', '/{accountId}/policies/data-retrieval', 'PUT'] as const
}

export function getPutAccountIdPoliciesDataRetrievalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[0]
      options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountIdPoliciesDataRetrievalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).policies['data-retrieval'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountIdPoliciesDataRetrieval<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[0]
          options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountIdPoliciesDataRetrievalMutationOptions<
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

export function getAccountIdVaultsVaultNameJobsJobIdOutputQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>[0],
) {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/jobs/{jobId}/output',
    params,
    params2,
    params3,
  ] as const
}

export function getAccountIdVaultsVaultNameJobsJobIdOutputQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameJobsJobIdOutputQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameJobsJobIdOutputQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        .jobs(params3)
        .output.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameJobsJobIdOutput<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameJobsJobIdOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameJobsJobIdOutputQueryOptions<TData, TError>(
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

export function useSuspenseAccountIdVaultsVaultNameJobsJobIdOutput<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameJobsJobIdOutputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameJobsJobIdOutputQueryOptions<TData, TError>(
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

export function getAccountIdVaultsVaultNameJobsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/jobs', params, params2, keyArgs] as const
}

export function getAccountIdVaultsVaultNameJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameJobsQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameJobsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameJobsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdVaultsVaultNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameJobsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountIdVaultsVaultNameJobsMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/jobs', 'POST'] as const
}

export function getPostAccountIdVaultsVaultNameJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdVaultsVaultNameJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).vaults(params2).jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdVaultsVaultNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountIdVaultsVaultNameJobsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdVaultsVaultNameMultipartUploadsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/multipart-uploads',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAccountIdVaultsVaultNameMultipartUploadsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameMultipartUploadsQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameMultipartUploadsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['multipart-uploads'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameMultipartUploads<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameMultipartUploadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameMultipartUploadsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdVaultsVaultNameMultipartUploads<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameMultipartUploadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameMultipartUploadsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountIdVaultsVaultNameMultipartUploadsMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/multipart-uploads', 'POST'] as const
}

export function getPostAccountIdVaultsVaultNameMultipartUploadsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdVaultsVaultNameMultipartUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['multipart-uploads'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdVaultsVaultNameMultipartUploads<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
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
  const mutationDefaults = getPostAccountIdVaultsVaultNameMultipartUploadsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdProvisionedCapacityQueryKey(params: Parameters<typeof client>[0]) {
  return ['{accountId}', '/{accountId}/provisioned-capacity', params] as const
}

export function getAccountIdProvisionedCapacityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdProvisionedCapacityQueryKey>
  >({
    queryKey: getAccountIdProvisionedCapacityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['provisioned-capacity'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdProvisionedCapacity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdProvisionedCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdProvisionedCapacityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdProvisionedCapacity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdProvisionedCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdProvisionedCapacityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountIdProvisionedCapacityMutationKey() {
  return ['{accountId}', '/{accountId}/provisioned-capacity', 'POST'] as const
}

export function getPostAccountIdProvisionedCapacityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdProvisionedCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['provisioned-capacity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdProvisionedCapacity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountIdProvisionedCapacityMutationOptions<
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

export function getAccountIdVaultsVaultNameTagsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/tags', params, params2] as const
}

export function getAccountIdVaultsVaultNameTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsVaultNameTagsQueryKey>
  >({
    queryKey: getAccountIdVaultsVaultNameTagsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaultsVaultNameTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountIdVaultsVaultNameTagsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountIdVaultsVaultNameTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsVaultNameTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountIdVaultsVaultNameTagsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountIdVaultsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['vaults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{accountId}', '/{accountId}/vaults', params, keyArgs] as const
}

export function getAccountIdVaultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['vaults']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdVaultsQueryKey>
  >({
    queryKey: getAccountIdVaultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).vaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdVaults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['vaults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountIdVaultsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountIdVaults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdVaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['vaults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountIdVaultsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountIdVaultsVaultNameTagsOperationRemoveMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/tags#operation=remove', 'POST'] as const
}

export function getPostAccountIdVaultsVaultNameTagsOperationRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdVaultsVaultNameTagsOperationRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .vaults(params2)
        ['tags#operation=remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdVaultsVaultNameTagsOperationRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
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
  const mutationDefaults = getPostAccountIdVaultsVaultNameTagsOperationRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountIdVaultsVaultNameArchivesMutationKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/archives', 'POST'] as const
}

export function getPostAccountIdVaultsVaultNameArchivesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIdVaultsVaultNameArchivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).vaults(params2).archives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIdVaultsVaultNameArchives<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']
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
  const mutationDefaults = getPostAccountIdVaultsVaultNameArchivesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
