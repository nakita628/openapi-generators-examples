import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountIdKey() {
  return ['{accountId}'] as const
}

export function getGetAccountIdVaultsVaultNameMultipartUploadsUploadIdKey(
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

export function useGetAccountIdVaultsVaultNameMultipartUploadsUploadId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameMultipartUploadsUploadIdKey(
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
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['multipart-uploads'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameMultipartUploadsUploadId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameMultipartUploadsUploadIdKey(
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
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['multipart-uploads'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountIdVaultsVaultNameMultipartUploadsUploadIdKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/multipart-uploads/{uploadId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountIdVaultsVaultNameMultipartUploadsUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['put']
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
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['multipart-uploads'](params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountIdVaultsVaultNameMultipartUploadsUploadIdKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/multipart-uploads/{uploadId}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdVaultsVaultNameMultipartUploadsUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['post']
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
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['multipart-uploads'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountIdVaultsVaultNameMultipartUploadsUploadIdKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/multipart-uploads/{uploadId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountIdVaultsVaultNameMultipartUploadsUploadIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']>['delete']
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
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['multipart-uploads'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdVaultsVaultNameLockPolicyKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/lock-policy', params, params2] as const
}

export function useGetAccountIdVaultsVaultNameLockPolicy<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameLockPolicyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['lock-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameLockPolicy<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameLockPolicyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['lock-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountIdVaultsVaultNameLockPolicyKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/lock-policy', 'POST'] as const
}

export function usePostAccountIdVaultsVaultNameLockPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdVaultsVaultNameLockPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']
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
              ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['lock-policy'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountIdVaultsVaultNameLockPolicyKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/lock-policy', 'DELETE'] as const
}

export function useDeleteAccountIdVaultsVaultNameLockPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountIdVaultsVaultNameLockPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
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
              ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['lock-policy'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountIdVaultsVaultNameTagsOperationAddKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/tags#operation=add', 'POST'] as const
}

export function usePostAccountIdVaultsVaultNameTagsOperationAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdVaultsVaultNameTagsOperationAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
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
              ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['tags#operation=add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountIdVaultsVaultNameLockPolicyLockIdKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/lock-policy/{lockId}', 'POST'] as const
}

export function usePostAccountIdVaultsVaultNameLockPolicyLockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdVaultsVaultNameLockPolicyLockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['lock-policy']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['lock-policy'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdVaultsVaultNameKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}', params, params2] as const
}

export function useGetAccountIdVaultsVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).vaults(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).vaults(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountIdVaultsVaultNameKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}', 'PUT'] as const
}

export function usePutAccountIdVaultsVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountIdVaultsVaultNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).vaults(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountIdVaultsVaultNameKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}', 'DELETE'] as const
}

export function useDeleteAccountIdVaultsVaultName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountIdVaultsVaultNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).vaults(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountIdVaultsVaultNameArchivesArchiveIdKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/archives/{archiveId}', 'DELETE'] as const
}

export function useDeleteAccountIdVaultsVaultNameArchivesArchiveId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountIdVaultsVaultNameArchivesArchiveIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          .archives(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdVaultsVaultNameAccessPolicyKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/access-policy', params, params2] as const
}

export function useGetAccountIdVaultsVaultNameAccessPolicy<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameAccessPolicyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['access-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameAccessPolicy<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameAccessPolicyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['access-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountIdVaultsVaultNameAccessPolicyKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/access-policy', 'PUT'] as const
}

export function usePutAccountIdVaultsVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountIdVaultsVaultNameAccessPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']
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
              ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['access-policy'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountIdVaultsVaultNameAccessPolicyKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/access-policy', 'DELETE'] as const
}

export function useDeleteAccountIdVaultsVaultNameAccessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountIdVaultsVaultNameAccessPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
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
              ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['access-policy']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['access-policy'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdVaultsVaultNameNotificationConfigurationKey(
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

export function useGetAccountIdVaultsVaultNameNotificationConfiguration<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameNotificationConfigurationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['notification-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameNotificationConfiguration<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameNotificationConfigurationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['notification-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountIdVaultsVaultNameNotificationConfigurationKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/notification-configuration',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountIdVaultsVaultNameNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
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
              ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['notification-configuration'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountIdVaultsVaultNameNotificationConfigurationKey() {
  return [
    '{accountId}',
    '/{accountId}/vaults/{vaultName}/notification-configuration',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountIdVaultsVaultNameNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['notification-configuration']['delete']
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
                ReturnType<typeof client>['vaults']
              >['notification-configuration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['vaults']
              >['notification-configuration']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['notification-configuration'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdVaultsVaultNameJobsJobIdKey(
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

export function useGetAccountIdVaultsVaultNameJobsJobId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameJobsJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          .jobs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameJobsJobId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameJobsJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          .jobs(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountIdPoliciesDataRetrievalKey(params: Parameters<typeof client>[0]) {
  return ['{accountId}', '/{accountId}/policies/data-retrieval', params] as const
}

export function useGetAccountIdPoliciesDataRetrieval<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdPoliciesDataRetrievalKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).policies['data-retrieval'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdPoliciesDataRetrieval<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdPoliciesDataRetrievalKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).policies['data-retrieval'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountIdPoliciesDataRetrievalKey() {
  return ['{accountId}', '/{accountId}/policies/data-retrieval', 'PUT'] as const
}

export function usePutAccountIdPoliciesDataRetrieval<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[0]
        options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountIdPoliciesDataRetrievalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['policies']['data-retrieval']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[0]
        options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[0]
            options?: Parameters<ReturnType<typeof client>['policies']['data-retrieval']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).policies['data-retrieval'].put(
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

export function getGetAccountIdVaultsVaultNameJobsJobIdOutputKey(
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

export function useGetAccountIdVaultsVaultNameJobsJobIdOutput<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameJobsJobIdOutputKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          .jobs(params3)
          .output.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameJobsJobIdOutput<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameJobsJobIdOutputKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']>['output']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          .jobs(params3)
          .output.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountIdVaultsVaultNameJobsKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/jobs', params, params2, keyArgs] as const
}

export function useGetAccountIdVaultsVaultNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameJobsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).vaults(params2).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameJobsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).vaults(params2).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountIdVaultsVaultNameJobsKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/jobs', 'POST'] as const
}

export function usePostAccountIdVaultsVaultNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdVaultsVaultNameJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          .jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdVaultsVaultNameMultipartUploadsKey(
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

export function useGetAccountIdVaultsVaultNameMultipartUploads<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameMultipartUploadsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['multipart-uploads'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameMultipartUploads<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameMultipartUploadsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['multipart-uploads'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountIdVaultsVaultNameMultipartUploadsKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/multipart-uploads', 'POST'] as const
}

export function usePostAccountIdVaultsVaultNameMultipartUploads<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdVaultsVaultNameMultipartUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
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
              ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['multipart-uploads']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['multipart-uploads'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountIdProvisionedCapacityKey(params: Parameters<typeof client>[0]) {
  return ['{accountId}', '/{accountId}/provisioned-capacity', params] as const
}

export function useGetAccountIdProvisionedCapacity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdProvisionedCapacityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)['provisioned-capacity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdProvisionedCapacity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdProvisionedCapacityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)['provisioned-capacity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountIdProvisionedCapacityKey() {
  return ['{accountId}', '/{accountId}/provisioned-capacity', 'POST'] as const
}

export function usePostAccountIdProvisionedCapacity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdProvisionedCapacityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['provisioned-capacity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['provisioned-capacity']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)['provisioned-capacity'].post(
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

export function getGetAccountIdVaultsVaultNameTagsKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
) {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/tags', params, params2] as const
}

export function useGetAccountIdVaultsVaultNameTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).vaults(params2).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaultsVaultNameTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsVaultNameTagsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).vaults(params2).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountIdVaultsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['vaults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{accountId}', '/{accountId}/vaults', params, keyArgs] as const
}

export function useGetAccountIdVaults<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['vaults']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).vaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountIdVaults<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['vaults']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountIdVaultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['vaults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).vaults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountIdVaultsVaultNameTagsOperationRemoveKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/tags#operation=remove', 'POST'] as const
}

export function usePostAccountIdVaultsVaultNameTagsOperationRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdVaultsVaultNameTagsOperationRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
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
              ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['tags#operation=remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          ['tags#operation=remove'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountIdVaultsVaultNameArchivesKey() {
  return ['{accountId}', '/{accountId}/vaults/{vaultName}/archives', 'POST'] as const
}

export function usePostAccountIdVaultsVaultNameArchives<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['vaults']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountIdVaultsVaultNameArchivesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['vaults']>['archives']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .vaults(params2)
          .archives.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
