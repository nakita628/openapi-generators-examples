import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetTrentServiceCancelKeyDeletionKey() {
  return ['#X-Amz-Target=TrentService.CancelKeyDeletion'] as const
}

export function getXAmzTargetTrentServiceConnectCustomKeyStoreKey() {
  return ['#X-Amz-Target=TrentService.ConnectCustomKeyStore'] as const
}

export function getXAmzTargetTrentServiceCreateAliasKey() {
  return ['#X-Amz-Target=TrentService.CreateAlias'] as const
}

export function getXAmzTargetTrentServiceCreateCustomKeyStoreKey() {
  return ['#X-Amz-Target=TrentService.CreateCustomKeyStore'] as const
}

export function getXAmzTargetTrentServiceCreateGrantKey() {
  return ['#X-Amz-Target=TrentService.CreateGrant'] as const
}

export function getXAmzTargetTrentServiceCreateKeyKey() {
  return ['#X-Amz-Target=TrentService.CreateKey'] as const
}

export function getXAmzTargetTrentServiceDecryptKey() {
  return ['#X-Amz-Target=TrentService.Decrypt'] as const
}

export function getXAmzTargetTrentServiceDeleteAliasKey() {
  return ['#X-Amz-Target=TrentService.DeleteAlias'] as const
}

export function getXAmzTargetTrentServiceDeleteCustomKeyStoreKey() {
  return ['#X-Amz-Target=TrentService.DeleteCustomKeyStore'] as const
}

export function getXAmzTargetTrentServiceDeleteImportedKeyMaterialKey() {
  return ['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial'] as const
}

export function getXAmzTargetTrentServiceDescribeCustomKeyStoresKey() {
  return ['#X-Amz-Target=TrentService.DescribeCustomKeyStores'] as const
}

export function getXAmzTargetTrentServiceDescribeKeyKey() {
  return ['#X-Amz-Target=TrentService.DescribeKey'] as const
}

export function getXAmzTargetTrentServiceDisableKeyKey() {
  return ['#X-Amz-Target=TrentService.DisableKey'] as const
}

export function getXAmzTargetTrentServiceDisableKeyRotationKey() {
  return ['#X-Amz-Target=TrentService.DisableKeyRotation'] as const
}

export function getXAmzTargetTrentServiceDisconnectCustomKeyStoreKey() {
  return ['#X-Amz-Target=TrentService.DisconnectCustomKeyStore'] as const
}

export function getXAmzTargetTrentServiceEnableKeyKey() {
  return ['#X-Amz-Target=TrentService.EnableKey'] as const
}

export function getXAmzTargetTrentServiceEnableKeyRotationKey() {
  return ['#X-Amz-Target=TrentService.EnableKeyRotation'] as const
}

export function getXAmzTargetTrentServiceEncryptKey() {
  return ['#X-Amz-Target=TrentService.Encrypt'] as const
}

export function getXAmzTargetTrentServiceGenerateDataKeyKey() {
  return ['#X-Amz-Target=TrentService.GenerateDataKey'] as const
}

export function getXAmzTargetTrentServiceGenerateDataKeyPairKey() {
  return ['#X-Amz-Target=TrentService.GenerateDataKeyPair'] as const
}

export function getXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextKey() {
  return ['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext'] as const
}

export function getXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextKey() {
  return ['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext'] as const
}

export function getXAmzTargetTrentServiceGenerateMacKey() {
  return ['#X-Amz-Target=TrentService.GenerateMac'] as const
}

export function getXAmzTargetTrentServiceGenerateRandomKey() {
  return ['#X-Amz-Target=TrentService.GenerateRandom'] as const
}

export function getXAmzTargetTrentServiceGetKeyPolicyKey() {
  return ['#X-Amz-Target=TrentService.GetKeyPolicy'] as const
}

export function getXAmzTargetTrentServiceGetKeyRotationStatusKey() {
  return ['#X-Amz-Target=TrentService.GetKeyRotationStatus'] as const
}

export function getXAmzTargetTrentServiceGetParametersForImportKey() {
  return ['#X-Amz-Target=TrentService.GetParametersForImport'] as const
}

export function getXAmzTargetTrentServiceGetPublicKeyKey() {
  return ['#X-Amz-Target=TrentService.GetPublicKey'] as const
}

export function getXAmzTargetTrentServiceImportKeyMaterialKey() {
  return ['#X-Amz-Target=TrentService.ImportKeyMaterial'] as const
}

export function getXAmzTargetTrentServiceListAliasesKey() {
  return ['#X-Amz-Target=TrentService.ListAliases'] as const
}

export function getXAmzTargetTrentServiceListGrantsKey() {
  return ['#X-Amz-Target=TrentService.ListGrants'] as const
}

export function getXAmzTargetTrentServiceListKeyPoliciesKey() {
  return ['#X-Amz-Target=TrentService.ListKeyPolicies'] as const
}

export function getXAmzTargetTrentServiceListKeysKey() {
  return ['#X-Amz-Target=TrentService.ListKeys'] as const
}

export function getXAmzTargetTrentServiceListResourceTagsKey() {
  return ['#X-Amz-Target=TrentService.ListResourceTags'] as const
}

export function getXAmzTargetTrentServiceListRetirableGrantsKey() {
  return ['#X-Amz-Target=TrentService.ListRetirableGrants'] as const
}

export function getXAmzTargetTrentServicePutKeyPolicyKey() {
  return ['#X-Amz-Target=TrentService.PutKeyPolicy'] as const
}

export function getXAmzTargetTrentServiceReEncryptKey() {
  return ['#X-Amz-Target=TrentService.ReEncrypt'] as const
}

export function getXAmzTargetTrentServiceReplicateKeyKey() {
  return ['#X-Amz-Target=TrentService.ReplicateKey'] as const
}

export function getXAmzTargetTrentServiceRetireGrantKey() {
  return ['#X-Amz-Target=TrentService.RetireGrant'] as const
}

export function getXAmzTargetTrentServiceRevokeGrantKey() {
  return ['#X-Amz-Target=TrentService.RevokeGrant'] as const
}

export function getXAmzTargetTrentServiceScheduleKeyDeletionKey() {
  return ['#X-Amz-Target=TrentService.ScheduleKeyDeletion'] as const
}

export function getXAmzTargetTrentServiceSignKey() {
  return ['#X-Amz-Target=TrentService.Sign'] as const
}

export function getXAmzTargetTrentServiceTagResourceKey() {
  return ['#X-Amz-Target=TrentService.TagResource'] as const
}

export function getXAmzTargetTrentServiceUntagResourceKey() {
  return ['#X-Amz-Target=TrentService.UntagResource'] as const
}

export function getXAmzTargetTrentServiceUpdateAliasKey() {
  return ['#X-Amz-Target=TrentService.UpdateAlias'] as const
}

export function getXAmzTargetTrentServiceUpdateCustomKeyStoreKey() {
  return ['#X-Amz-Target=TrentService.UpdateCustomKeyStore'] as const
}

export function getXAmzTargetTrentServiceUpdateKeyDescriptionKey() {
  return ['#X-Amz-Target=TrentService.UpdateKeyDescription'] as const
}

export function getXAmzTargetTrentServiceUpdatePrimaryRegionKey() {
  return ['#X-Amz-Target=TrentService.UpdatePrimaryRegion'] as const
}

export function getXAmzTargetTrentServiceVerifyKey() {
  return ['#X-Amz-Target=TrentService.Verify'] as const
}

export function getXAmzTargetTrentServiceVerifyMacKey() {
  return ['#X-Amz-Target=TrentService.VerifyMac'] as const
}

export function getPostXAmzTargetTrentServiceCancelKeyDeletionKey() {
  return [
    '#X-Amz-Target=TrentService.CancelKeyDeletion',
    '/#X-Amz-Target=TrentService.CancelKeyDeletion',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceCancelKeyDeletion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceCancelKeyDeletionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.CancelKeyDeletion'].post(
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

export function getPostXAmzTargetTrentServiceConnectCustomKeyStoreKey() {
  return [
    '#X-Amz-Target=TrentService.ConnectCustomKeyStore',
    '/#X-Amz-Target=TrentService.ConnectCustomKeyStore',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceConnectCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceConnectCustomKeyStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.ConnectCustomKeyStore'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceCreateAliasKey() {
  return [
    '#X-Amz-Target=TrentService.CreateAlias',
    '/#X-Amz-Target=TrentService.CreateAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceCreateAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceCreateAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.CreateAlias'].post(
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

export function getPostXAmzTargetTrentServiceCreateCustomKeyStoreKey() {
  return [
    '#X-Amz-Target=TrentService.CreateCustomKeyStore',
    '/#X-Amz-Target=TrentService.CreateCustomKeyStore',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceCreateCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceCreateCustomKeyStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.CreateCustomKeyStore'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceCreateGrantKey() {
  return [
    '#X-Amz-Target=TrentService.CreateGrant',
    '/#X-Amz-Target=TrentService.CreateGrant',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceCreateGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceCreateGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.CreateGrant'].post(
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

export function getPostXAmzTargetTrentServiceCreateKeyKey() {
  return [
    '#X-Amz-Target=TrentService.CreateKey',
    '/#X-Amz-Target=TrentService.CreateKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceCreateKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceCreateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.CreateKey'].post(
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

export function getPostXAmzTargetTrentServiceDecryptKey() {
  return [
    '#X-Amz-Target=TrentService.Decrypt',
    '/#X-Amz-Target=TrentService.Decrypt',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDecrypt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDecryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.Decrypt'].post(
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

export function getPostXAmzTargetTrentServiceDeleteAliasKey() {
  return [
    '#X-Amz-Target=TrentService.DeleteAlias',
    '/#X-Amz-Target=TrentService.DeleteAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDeleteAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDeleteAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.DeleteAlias'].post(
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

export function getPostXAmzTargetTrentServiceDeleteCustomKeyStoreKey() {
  return [
    '#X-Amz-Target=TrentService.DeleteCustomKeyStore',
    '/#X-Amz-Target=TrentService.DeleteCustomKeyStore',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDeleteCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDeleteCustomKeyStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.DeleteCustomKeyStore'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceDeleteImportedKeyMaterialKey() {
  return [
    '#X-Amz-Target=TrentService.DeleteImportedKeyMaterial',
    '/#X-Amz-Target=TrentService.DeleteImportedKeyMaterial',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDeleteImportedKeyMaterial<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDeleteImportedKeyMaterialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.DeleteImportedKeyMaterial'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceDescribeCustomKeyStoresKey() {
  return [
    '#X-Amz-Target=TrentService.DescribeCustomKeyStores',
    '/#X-Amz-Target=TrentService.DescribeCustomKeyStores',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDescribeCustomKeyStores<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDescribeCustomKeyStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.DescribeCustomKeyStores'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceDescribeKeyKey() {
  return [
    '#X-Amz-Target=TrentService.DescribeKey',
    '/#X-Amz-Target=TrentService.DescribeKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDescribeKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDescribeKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.DescribeKey'].post(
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

export function getPostXAmzTargetTrentServiceDisableKeyKey() {
  return [
    '#X-Amz-Target=TrentService.DisableKey',
    '/#X-Amz-Target=TrentService.DisableKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDisableKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDisableKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.DisableKey'].post(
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

export function getPostXAmzTargetTrentServiceDisableKeyRotationKey() {
  return [
    '#X-Amz-Target=TrentService.DisableKeyRotation',
    '/#X-Amz-Target=TrentService.DisableKeyRotation',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDisableKeyRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDisableKeyRotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.DisableKeyRotation'].post(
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

export function getPostXAmzTargetTrentServiceDisconnectCustomKeyStoreKey() {
  return [
    '#X-Amz-Target=TrentService.DisconnectCustomKeyStore',
    '/#X-Amz-Target=TrentService.DisconnectCustomKeyStore',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceDisconnectCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceDisconnectCustomKeyStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.DisconnectCustomKeyStore'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceEnableKeyKey() {
  return [
    '#X-Amz-Target=TrentService.EnableKey',
    '/#X-Amz-Target=TrentService.EnableKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceEnableKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceEnableKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.EnableKey'].post(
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

export function getPostXAmzTargetTrentServiceEnableKeyRotationKey() {
  return [
    '#X-Amz-Target=TrentService.EnableKeyRotation',
    '/#X-Amz-Target=TrentService.EnableKeyRotation',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceEnableKeyRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceEnableKeyRotationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.EnableKeyRotation'].post(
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

export function getPostXAmzTargetTrentServiceEncryptKey() {
  return [
    '#X-Amz-Target=TrentService.Encrypt',
    '/#X-Amz-Target=TrentService.Encrypt',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceEncrypt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceEncryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.Encrypt'].post(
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

export function getPostXAmzTargetTrentServiceGenerateDataKeyKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateDataKey',
    '/#X-Amz-Target=TrentService.GenerateDataKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGenerateDataKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGenerateDataKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.GenerateDataKey'].post(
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

export function getPostXAmzTargetTrentServiceGenerateDataKeyPairKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateDataKeyPair',
    '/#X-Amz-Target=TrentService.GenerateDataKeyPair',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGenerateDataKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGenerateDataKeyPairKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.GenerateDataKeyPair'].post(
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

export function getPostXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext',
    '/#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintext<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext',
    '/#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintext<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceGenerateMacKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateMac',
    '/#X-Amz-Target=TrentService.GenerateMac',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGenerateMac<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGenerateMacKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.GenerateMac'].post(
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

export function getPostXAmzTargetTrentServiceGenerateRandomKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateRandom',
    '/#X-Amz-Target=TrentService.GenerateRandom',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGenerateRandom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGenerateRandomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>[1]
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
              (typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.GenerateRandom'].post(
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

export function getPostXAmzTargetTrentServiceGetKeyPolicyKey() {
  return [
    '#X-Amz-Target=TrentService.GetKeyPolicy',
    '/#X-Amz-Target=TrentService.GetKeyPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGetKeyPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGetKeyPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.GetKeyPolicy'].post(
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

export function getPostXAmzTargetTrentServiceGetKeyRotationStatusKey() {
  return [
    '#X-Amz-Target=TrentService.GetKeyRotationStatus',
    '/#X-Amz-Target=TrentService.GetKeyRotationStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGetKeyRotationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGetKeyRotationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.GetKeyRotationStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceGetParametersForImportKey() {
  return [
    '#X-Amz-Target=TrentService.GetParametersForImport',
    '/#X-Amz-Target=TrentService.GetParametersForImport',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGetParametersForImport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGetParametersForImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.GetParametersForImport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceGetPublicKeyKey() {
  return [
    '#X-Amz-Target=TrentService.GetPublicKey',
    '/#X-Amz-Target=TrentService.GetPublicKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceGetPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceGetPublicKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.GetPublicKey'].post(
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

export function getPostXAmzTargetTrentServiceImportKeyMaterialKey() {
  return [
    '#X-Amz-Target=TrentService.ImportKeyMaterial',
    '/#X-Amz-Target=TrentService.ImportKeyMaterial',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceImportKeyMaterial<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceImportKeyMaterialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ImportKeyMaterial'].post(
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

export function getPostXAmzTargetTrentServiceListAliasesKey() {
  return [
    '#X-Amz-Target=TrentService.ListAliases',
    '/#X-Amz-Target=TrentService.ListAliases',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceListAliases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceListAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ListAliases'].post(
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

export function getPostXAmzTargetTrentServiceListGrantsKey() {
  return [
    '#X-Amz-Target=TrentService.ListGrants',
    '/#X-Amz-Target=TrentService.ListGrants',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceListGrants<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceListGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ListGrants'].post(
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

export function getPostXAmzTargetTrentServiceListKeyPoliciesKey() {
  return [
    '#X-Amz-Target=TrentService.ListKeyPolicies',
    '/#X-Amz-Target=TrentService.ListKeyPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceListKeyPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceListKeyPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ListKeyPolicies'].post(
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

export function getPostXAmzTargetTrentServiceListKeysKey() {
  return [
    '#X-Amz-Target=TrentService.ListKeys',
    '/#X-Amz-Target=TrentService.ListKeys',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceListKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceListKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ListKeys'].post(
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

export function getPostXAmzTargetTrentServiceListResourceTagsKey() {
  return [
    '#X-Amz-Target=TrentService.ListResourceTags',
    '/#X-Amz-Target=TrentService.ListResourceTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceListResourceTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceListResourceTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ListResourceTags'].post(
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

export function getPostXAmzTargetTrentServiceListRetirableGrantsKey() {
  return [
    '#X-Amz-Target=TrentService.ListRetirableGrants',
    '/#X-Amz-Target=TrentService.ListRetirableGrants',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceListRetirableGrants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceListRetirableGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ListRetirableGrants'].post(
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

export function getPostXAmzTargetTrentServicePutKeyPolicyKey() {
  return [
    '#X-Amz-Target=TrentService.PutKeyPolicy',
    '/#X-Amz-Target=TrentService.PutKeyPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServicePutKeyPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServicePutKeyPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.PutKeyPolicy'].post(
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

export function getPostXAmzTargetTrentServiceReEncryptKey() {
  return [
    '#X-Amz-Target=TrentService.ReEncrypt',
    '/#X-Amz-Target=TrentService.ReEncrypt',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceReEncrypt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceReEncryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ReEncrypt'].post(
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

export function getPostXAmzTargetTrentServiceReplicateKeyKey() {
  return [
    '#X-Amz-Target=TrentService.ReplicateKey',
    '/#X-Amz-Target=TrentService.ReplicateKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceReplicateKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceReplicateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ReplicateKey'].post(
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

export function getPostXAmzTargetTrentServiceRetireGrantKey() {
  return [
    '#X-Amz-Target=TrentService.RetireGrant',
    '/#X-Amz-Target=TrentService.RetireGrant',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceRetireGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceRetireGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.RetireGrant'].post(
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

export function getPostXAmzTargetTrentServiceRevokeGrantKey() {
  return [
    '#X-Amz-Target=TrentService.RevokeGrant',
    '/#X-Amz-Target=TrentService.RevokeGrant',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceRevokeGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceRevokeGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.RevokeGrant'].post(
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

export function getPostXAmzTargetTrentServiceScheduleKeyDeletionKey() {
  return [
    '#X-Amz-Target=TrentService.ScheduleKeyDeletion',
    '/#X-Amz-Target=TrentService.ScheduleKeyDeletion',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceScheduleKeyDeletion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceScheduleKeyDeletionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.ScheduleKeyDeletion'].post(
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

export function getPostXAmzTargetTrentServiceSignKey() {
  return ['#X-Amz-Target=TrentService.Sign', '/#X-Amz-Target=TrentService.Sign', 'POST'] as const
}

export function usePostXAmzTargetTrentServiceSign<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceSignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.Sign'].post(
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

export function getPostXAmzTargetTrentServiceTagResourceKey() {
  return [
    '#X-Amz-Target=TrentService.TagResource',
    '/#X-Amz-Target=TrentService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.TagResource'].post(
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

export function getPostXAmzTargetTrentServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=TrentService.UntagResource',
    '/#X-Amz-Target=TrentService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.UntagResource'].post(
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

export function getPostXAmzTargetTrentServiceUpdateAliasKey() {
  return [
    '#X-Amz-Target=TrentService.UpdateAlias',
    '/#X-Amz-Target=TrentService.UpdateAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceUpdateAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceUpdateAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.UpdateAlias'].post(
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

export function getPostXAmzTargetTrentServiceUpdateCustomKeyStoreKey() {
  return [
    '#X-Amz-Target=TrentService.UpdateCustomKeyStore',
    '/#X-Amz-Target=TrentService.UpdateCustomKeyStore',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceUpdateCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceUpdateCustomKeyStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.UpdateCustomKeyStore'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceUpdateKeyDescriptionKey() {
  return [
    '#X-Amz-Target=TrentService.UpdateKeyDescription',
    '/#X-Amz-Target=TrentService.UpdateKeyDescription',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceUpdateKeyDescription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceUpdateKeyDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TrentService.UpdateKeyDescription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTrentServiceUpdatePrimaryRegionKey() {
  return [
    '#X-Amz-Target=TrentService.UpdatePrimaryRegion',
    '/#X-Amz-Target=TrentService.UpdatePrimaryRegion',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceUpdatePrimaryRegion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceUpdatePrimaryRegionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']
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
              (typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.UpdatePrimaryRegion'].post(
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

export function getPostXAmzTargetTrentServiceVerifyKey() {
  return [
    '#X-Amz-Target=TrentService.Verify',
    '/#X-Amz-Target=TrentService.Verify',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.Verify'].post(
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

export function getPostXAmzTargetTrentServiceVerifyMacKey() {
  return [
    '#X-Amz-Target=TrentService.VerifyMac',
    '/#X-Amz-Target=TrentService.VerifyMac',
    'POST',
  ] as const
}

export function usePostXAmzTargetTrentServiceVerifyMac<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTrentServiceVerifyMacKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TrentService.VerifyMac'].post(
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
