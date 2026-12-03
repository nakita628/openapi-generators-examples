import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetTrentServiceCancelKeyDeletionMutationKey() {
  return [
    '#X-Amz-Target=TrentService.CancelKeyDeletion',
    '/#X-Amz-Target=TrentService.CancelKeyDeletion',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceCancelKeyDeletionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceCancelKeyDeletionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.CancelKeyDeletion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceCancelKeyDeletion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CancelKeyDeletion']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceCancelKeyDeletionMutationOptions<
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

export function getPostXAmzTargetTrentServiceConnectCustomKeyStoreMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ConnectCustomKeyStore',
    '/#X-Amz-Target=TrentService.ConnectCustomKeyStore',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceConnectCustomKeyStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceConnectCustomKeyStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ConnectCustomKeyStore'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceConnectCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ConnectCustomKeyStore']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceConnectCustomKeyStoreMutationOptions<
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

export function getPostXAmzTargetTrentServiceCreateAliasMutationKey() {
  return [
    '#X-Amz-Target=TrentService.CreateAlias',
    '/#X-Amz-Target=TrentService.CreateAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceCreateAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceCreateAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.CreateAlias'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceCreateAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CreateAlias']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceCreateAliasMutationOptions<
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

export function getPostXAmzTargetTrentServiceCreateCustomKeyStoreMutationKey() {
  return [
    '#X-Amz-Target=TrentService.CreateCustomKeyStore',
    '/#X-Amz-Target=TrentService.CreateCustomKeyStore',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceCreateCustomKeyStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceCreateCustomKeyStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.CreateCustomKeyStore'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceCreateCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CreateCustomKeyStore']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceCreateCustomKeyStoreMutationOptions<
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

export function getPostXAmzTargetTrentServiceCreateGrantMutationKey() {
  return [
    '#X-Amz-Target=TrentService.CreateGrant',
    '/#X-Amz-Target=TrentService.CreateGrant',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceCreateGrantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceCreateGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.CreateGrant'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceCreateGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.CreateGrant']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceCreateGrantMutationOptions<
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

export function getPostXAmzTargetTrentServiceCreateKeyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.CreateKey',
    '/#X-Amz-Target=TrentService.CreateKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceCreateKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceCreateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.CreateKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceCreateKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.CreateKey']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceCreateKeyMutationOptions<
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

export function getPostXAmzTargetTrentServiceDecryptMutationKey() {
  return [
    '#X-Amz-Target=TrentService.Decrypt',
    '/#X-Amz-Target=TrentService.Decrypt',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDecryptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDecryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.Decrypt'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDecrypt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Decrypt']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDecryptMutationOptions<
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

export function getPostXAmzTargetTrentServiceDeleteAliasMutationKey() {
  return [
    '#X-Amz-Target=TrentService.DeleteAlias',
    '/#X-Amz-Target=TrentService.DeleteAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDeleteAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDeleteAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.DeleteAlias'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDeleteAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DeleteAlias']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDeleteAliasMutationOptions<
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

export function getPostXAmzTargetTrentServiceDeleteCustomKeyStoreMutationKey() {
  return [
    '#X-Amz-Target=TrentService.DeleteCustomKeyStore',
    '/#X-Amz-Target=TrentService.DeleteCustomKeyStore',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDeleteCustomKeyStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDeleteCustomKeyStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.DeleteCustomKeyStore'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDeleteCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DeleteCustomKeyStore']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDeleteCustomKeyStoreMutationOptions<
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

export function getPostXAmzTargetTrentServiceDeleteImportedKeyMaterialMutationKey() {
  return [
    '#X-Amz-Target=TrentService.DeleteImportedKeyMaterial',
    '/#X-Amz-Target=TrentService.DeleteImportedKeyMaterial',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDeleteImportedKeyMaterialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDeleteImportedKeyMaterialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TrentService.DeleteImportedKeyMaterial'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDeleteImportedKeyMaterial<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DeleteImportedKeyMaterial']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDeleteImportedKeyMaterialMutationOptions<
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

export function getPostXAmzTargetTrentServiceDescribeCustomKeyStoresMutationKey() {
  return [
    '#X-Amz-Target=TrentService.DescribeCustomKeyStores',
    '/#X-Amz-Target=TrentService.DescribeCustomKeyStores',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDescribeCustomKeyStoresMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDescribeCustomKeyStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TrentService.DescribeCustomKeyStores'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDescribeCustomKeyStores<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DescribeCustomKeyStores']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDescribeCustomKeyStoresMutationOptions<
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

export function getPostXAmzTargetTrentServiceDescribeKeyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.DescribeKey',
    '/#X-Amz-Target=TrentService.DescribeKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDescribeKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDescribeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.DescribeKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDescribeKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DescribeKey']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDescribeKeyMutationOptions<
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

export function getPostXAmzTargetTrentServiceDisableKeyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.DisableKey',
    '/#X-Amz-Target=TrentService.DisableKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDisableKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDisableKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.DisableKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDisableKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKey']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDisableKeyMutationOptions<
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

export function getPostXAmzTargetTrentServiceDisableKeyRotationMutationKey() {
  return [
    '#X-Amz-Target=TrentService.DisableKeyRotation',
    '/#X-Amz-Target=TrentService.DisableKeyRotation',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDisableKeyRotationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDisableKeyRotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.DisableKeyRotation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDisableKeyRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DisableKeyRotation']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDisableKeyRotationMutationOptions<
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

export function getPostXAmzTargetTrentServiceDisconnectCustomKeyStoreMutationKey() {
  return [
    '#X-Amz-Target=TrentService.DisconnectCustomKeyStore',
    '/#X-Amz-Target=TrentService.DisconnectCustomKeyStore',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceDisconnectCustomKeyStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceDisconnectCustomKeyStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TrentService.DisconnectCustomKeyStore'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceDisconnectCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.DisconnectCustomKeyStore']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceDisconnectCustomKeyStoreMutationOptions<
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

export function getPostXAmzTargetTrentServiceEnableKeyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.EnableKey',
    '/#X-Amz-Target=TrentService.EnableKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceEnableKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceEnableKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.EnableKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceEnableKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKey']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceEnableKeyMutationOptions<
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

export function getPostXAmzTargetTrentServiceEnableKeyRotationMutationKey() {
  return [
    '#X-Amz-Target=TrentService.EnableKeyRotation',
    '/#X-Amz-Target=TrentService.EnableKeyRotation',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceEnableKeyRotationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceEnableKeyRotationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.EnableKeyRotation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceEnableKeyRotation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.EnableKeyRotation']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceEnableKeyRotationMutationOptions<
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

export function getPostXAmzTargetTrentServiceEncryptMutationKey() {
  return [
    '#X-Amz-Target=TrentService.Encrypt',
    '/#X-Amz-Target=TrentService.Encrypt',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceEncryptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceEncryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.Encrypt'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceEncrypt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Encrypt']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceEncryptMutationOptions<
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

export function getPostXAmzTargetTrentServiceGenerateDataKeyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateDataKey',
    '/#X-Amz-Target=TrentService.GenerateDataKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGenerateDataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGenerateDataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.GenerateDataKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGenerateDataKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKey']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceGenerateDataKeyMutationOptions<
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

export function getPostXAmzTargetTrentServiceGenerateDataKeyPairMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateDataKeyPair',
    '/#X-Amz-Target=TrentService.GenerateDataKeyPair',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGenerateDataKeyPairMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGenerateDataKeyPairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.GenerateDataKeyPair'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGenerateDataKeyPair<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPair']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceGenerateDataKeyPairMutationOptions<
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

export function getPostXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext',
    '/#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintext<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext']['post']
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
    const mutationDefaults =
      getPostXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextMutationOptions<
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

export function getPostXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext',
    '/#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintext<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext']['post']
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
    const mutationDefaults =
      getPostXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextMutationOptions<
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

export function getPostXAmzTargetTrentServiceGenerateMacMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateMac',
    '/#X-Amz-Target=TrentService.GenerateMac',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGenerateMacMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGenerateMacMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.GenerateMac'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGenerateMac<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateMac']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceGenerateMacMutationOptions<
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

export function getPostXAmzTargetTrentServiceGenerateRandomMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GenerateRandom',
    '/#X-Amz-Target=TrentService.GenerateRandom',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGenerateRandomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGenerateRandomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.GenerateRandom'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGenerateRandom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GenerateRandom']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceGenerateRandomMutationOptions<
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

export function getPostXAmzTargetTrentServiceGetKeyPolicyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GetKeyPolicy',
    '/#X-Amz-Target=TrentService.GetKeyPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGetKeyPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGetKeyPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.GetKeyPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGetKeyPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetKeyPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceGetKeyPolicyMutationOptions<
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

export function getPostXAmzTargetTrentServiceGetKeyRotationStatusMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GetKeyRotationStatus',
    '/#X-Amz-Target=TrentService.GetKeyRotationStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGetKeyRotationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGetKeyRotationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.GetKeyRotationStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGetKeyRotationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetKeyRotationStatus']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceGetKeyRotationStatusMutationOptions<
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

export function getPostXAmzTargetTrentServiceGetParametersForImportMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GetParametersForImport',
    '/#X-Amz-Target=TrentService.GetParametersForImport',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGetParametersForImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGetParametersForImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TrentService.GetParametersForImport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGetParametersForImport<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetParametersForImport']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceGetParametersForImportMutationOptions<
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

export function getPostXAmzTargetTrentServiceGetPublicKeyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.GetPublicKey',
    '/#X-Amz-Target=TrentService.GetPublicKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceGetPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceGetPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.GetPublicKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceGetPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.GetPublicKey']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceGetPublicKeyMutationOptions<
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

export function getPostXAmzTargetTrentServiceImportKeyMaterialMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ImportKeyMaterial',
    '/#X-Amz-Target=TrentService.ImportKeyMaterial',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceImportKeyMaterialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceImportKeyMaterialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ImportKeyMaterial'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceImportKeyMaterial<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ImportKeyMaterial']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceImportKeyMaterialMutationOptions<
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

export function getPostXAmzTargetTrentServiceListAliasesMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ListAliases',
    '/#X-Amz-Target=TrentService.ListAliases',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceListAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceListAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ListAliases'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceListAliases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListAliases']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceListAliasesMutationOptions<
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

export function getPostXAmzTargetTrentServiceListGrantsMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ListGrants',
    '/#X-Amz-Target=TrentService.ListGrants',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceListGrantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceListGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ListGrants'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceListGrants<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListGrants']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceListGrantsMutationOptions<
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

export function getPostXAmzTargetTrentServiceListKeyPoliciesMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ListKeyPolicies',
    '/#X-Amz-Target=TrentService.ListKeyPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceListKeyPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceListKeyPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ListKeyPolicies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceListKeyPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListKeyPolicies']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceListKeyPoliciesMutationOptions<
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

export function getPostXAmzTargetTrentServiceListKeysMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ListKeys',
    '/#X-Amz-Target=TrentService.ListKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceListKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceListKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ListKeys'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceListKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListKeys']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceListKeysMutationOptions<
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

export function getPostXAmzTargetTrentServiceListResourceTagsMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ListResourceTags',
    '/#X-Amz-Target=TrentService.ListResourceTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceListResourceTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceListResourceTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ListResourceTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceListResourceTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListResourceTags']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceListResourceTagsMutationOptions<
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

export function getPostXAmzTargetTrentServiceListRetirableGrantsMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ListRetirableGrants',
    '/#X-Amz-Target=TrentService.ListRetirableGrants',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceListRetirableGrantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceListRetirableGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ListRetirableGrants'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceListRetirableGrants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ListRetirableGrants']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceListRetirableGrantsMutationOptions<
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

export function getPostXAmzTargetTrentServicePutKeyPolicyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.PutKeyPolicy',
    '/#X-Amz-Target=TrentService.PutKeyPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServicePutKeyPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServicePutKeyPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.PutKeyPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServicePutKeyPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.PutKeyPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServicePutKeyPolicyMutationOptions<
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

export function getPostXAmzTargetTrentServiceReEncryptMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ReEncrypt',
    '/#X-Amz-Target=TrentService.ReEncrypt',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceReEncryptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceReEncryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ReEncrypt'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceReEncrypt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReEncrypt']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceReEncryptMutationOptions<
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

export function getPostXAmzTargetTrentServiceReplicateKeyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ReplicateKey',
    '/#X-Amz-Target=TrentService.ReplicateKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceReplicateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceReplicateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ReplicateKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceReplicateKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ReplicateKey']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceReplicateKeyMutationOptions<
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

export function getPostXAmzTargetTrentServiceRetireGrantMutationKey() {
  return [
    '#X-Amz-Target=TrentService.RetireGrant',
    '/#X-Amz-Target=TrentService.RetireGrant',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceRetireGrantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceRetireGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.RetireGrant'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceRetireGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.RetireGrant']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceRetireGrantMutationOptions<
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

export function getPostXAmzTargetTrentServiceRevokeGrantMutationKey() {
  return [
    '#X-Amz-Target=TrentService.RevokeGrant',
    '/#X-Amz-Target=TrentService.RevokeGrant',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceRevokeGrantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceRevokeGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.RevokeGrant'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceRevokeGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.RevokeGrant']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceRevokeGrantMutationOptions<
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

export function getPostXAmzTargetTrentServiceScheduleKeyDeletionMutationKey() {
  return [
    '#X-Amz-Target=TrentService.ScheduleKeyDeletion',
    '/#X-Amz-Target=TrentService.ScheduleKeyDeletion',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceScheduleKeyDeletionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceScheduleKeyDeletionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.ScheduleKeyDeletion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceScheduleKeyDeletion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.ScheduleKeyDeletion']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceScheduleKeyDeletionMutationOptions<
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

export function getPostXAmzTargetTrentServiceSignMutationKey() {
  return ['#X-Amz-Target=TrentService.Sign', '/#X-Amz-Target=TrentService.Sign', 'POST'] as const
}

export function getPostXAmzTargetTrentServiceSignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceSignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.Sign'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceSign<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Sign']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceSignMutationOptions<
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

export function getPostXAmzTargetTrentServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=TrentService.TagResource',
    '/#X-Amz-Target=TrentService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetTrentServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=TrentService.UntagResource',
    '/#X-Amz-Target=TrentService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetTrentServiceUpdateAliasMutationKey() {
  return [
    '#X-Amz-Target=TrentService.UpdateAlias',
    '/#X-Amz-Target=TrentService.UpdateAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceUpdateAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceUpdateAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.UpdateAlias'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceUpdateAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdateAlias']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceUpdateAliasMutationOptions<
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

export function getPostXAmzTargetTrentServiceUpdateCustomKeyStoreMutationKey() {
  return [
    '#X-Amz-Target=TrentService.UpdateCustomKeyStore',
    '/#X-Amz-Target=TrentService.UpdateCustomKeyStore',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceUpdateCustomKeyStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceUpdateCustomKeyStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.UpdateCustomKeyStore'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceUpdateCustomKeyStore<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdateCustomKeyStore']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceUpdateCustomKeyStoreMutationOptions<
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

export function getPostXAmzTargetTrentServiceUpdateKeyDescriptionMutationKey() {
  return [
    '#X-Amz-Target=TrentService.UpdateKeyDescription',
    '/#X-Amz-Target=TrentService.UpdateKeyDescription',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceUpdateKeyDescriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceUpdateKeyDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.UpdateKeyDescription'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceUpdateKeyDescription<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdateKeyDescription']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceUpdateKeyDescriptionMutationOptions<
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

export function getPostXAmzTargetTrentServiceUpdatePrimaryRegionMutationKey() {
  return [
    '#X-Amz-Target=TrentService.UpdatePrimaryRegion',
    '/#X-Amz-Target=TrentService.UpdatePrimaryRegion',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceUpdatePrimaryRegionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceUpdatePrimaryRegionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.UpdatePrimaryRegion'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceUpdatePrimaryRegion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TrentService.UpdatePrimaryRegion']['post']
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
    const mutationDefaults = getPostXAmzTargetTrentServiceUpdatePrimaryRegionMutationOptions<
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

export function getPostXAmzTargetTrentServiceVerifyMutationKey() {
  return [
    '#X-Amz-Target=TrentService.Verify',
    '/#X-Amz-Target=TrentService.Verify',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.Verify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.Verify']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceVerifyMutationOptions<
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

export function getPostXAmzTargetTrentServiceVerifyMacMutationKey() {
  return [
    '#X-Amz-Target=TrentService.VerifyMac',
    '/#X-Amz-Target=TrentService.VerifyMac',
    'POST',
  ] as const
}

export function getPostXAmzTargetTrentServiceVerifyMacMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTrentServiceVerifyMacMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TrentService.VerifyMac'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTrentServiceVerifyMac<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=TrentService.VerifyMac']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTrentServiceVerifyMacMutationOptions<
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
