import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetSecretsmanagerCancelRotateSecretKey() {
  return ['#X-Amz-Target=secretsmanager.CancelRotateSecret'] as const
}

export function getXAmzTargetSecretsmanagerCreateSecretKey() {
  return ['#X-Amz-Target=secretsmanager.CreateSecret'] as const
}

export function getXAmzTargetSecretsmanagerDeleteResourcePolicyKey() {
  return ['#X-Amz-Target=secretsmanager.DeleteResourcePolicy'] as const
}

export function getXAmzTargetSecretsmanagerDeleteSecretKey() {
  return ['#X-Amz-Target=secretsmanager.DeleteSecret'] as const
}

export function getXAmzTargetSecretsmanagerDescribeSecretKey() {
  return ['#X-Amz-Target=secretsmanager.DescribeSecret'] as const
}

export function getXAmzTargetSecretsmanagerGetRandomPasswordKey() {
  return ['#X-Amz-Target=secretsmanager.GetRandomPassword'] as const
}

export function getXAmzTargetSecretsmanagerGetResourcePolicyKey() {
  return ['#X-Amz-Target=secretsmanager.GetResourcePolicy'] as const
}

export function getXAmzTargetSecretsmanagerGetSecretValueKey() {
  return ['#X-Amz-Target=secretsmanager.GetSecretValue'] as const
}

export function getXAmzTargetSecretsmanagerListSecretVersionIdsKey() {
  return ['#X-Amz-Target=secretsmanager.ListSecretVersionIds'] as const
}

export function getXAmzTargetSecretsmanagerListSecretsKey() {
  return ['#X-Amz-Target=secretsmanager.ListSecrets'] as const
}

export function getXAmzTargetSecretsmanagerPutResourcePolicyKey() {
  return ['#X-Amz-Target=secretsmanager.PutResourcePolicy'] as const
}

export function getXAmzTargetSecretsmanagerPutSecretValueKey() {
  return ['#X-Amz-Target=secretsmanager.PutSecretValue'] as const
}

export function getXAmzTargetSecretsmanagerRemoveRegionsFromReplicationKey() {
  return ['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication'] as const
}

export function getXAmzTargetSecretsmanagerReplicateSecretToRegionsKey() {
  return ['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions'] as const
}

export function getXAmzTargetSecretsmanagerRestoreSecretKey() {
  return ['#X-Amz-Target=secretsmanager.RestoreSecret'] as const
}

export function getXAmzTargetSecretsmanagerRotateSecretKey() {
  return ['#X-Amz-Target=secretsmanager.RotateSecret'] as const
}

export function getXAmzTargetSecretsmanagerStopReplicationToReplicaKey() {
  return ['#X-Amz-Target=secretsmanager.StopReplicationToReplica'] as const
}

export function getXAmzTargetSecretsmanagerTagResourceKey() {
  return ['#X-Amz-Target=secretsmanager.TagResource'] as const
}

export function getXAmzTargetSecretsmanagerUntagResourceKey() {
  return ['#X-Amz-Target=secretsmanager.UntagResource'] as const
}

export function getXAmzTargetSecretsmanagerUpdateSecretKey() {
  return ['#X-Amz-Target=secretsmanager.UpdateSecret'] as const
}

export function getXAmzTargetSecretsmanagerUpdateSecretVersionStageKey() {
  return ['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage'] as const
}

export function getXAmzTargetSecretsmanagerValidateResourcePolicyKey() {
  return ['#X-Amz-Target=secretsmanager.ValidateResourcePolicy'] as const
}

export function getPostXAmzTargetSecretsmanagerCancelRotateSecretMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.CancelRotateSecret',
    '/#X-Amz-Target=secretsmanager.CancelRotateSecret',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerCancelRotateSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerCancelRotateSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.CancelRotateSecret'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerCancelRotateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerCancelRotateSecretMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerCreateSecretMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.CreateSecret',
    '/#X-Amz-Target=secretsmanager.CreateSecret',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerCreateSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerCreateSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.CreateSecret'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerCreateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerCreateSecretMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerDeleteResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.DeleteResourcePolicy',
    '/#X-Amz-Target=secretsmanager.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerDeleteResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerDeleteResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=secretsmanager.DeleteResourcePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerDeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']>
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
                (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerDeleteResourcePolicyMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerDeleteSecretMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.DeleteSecret',
    '/#X-Amz-Target=secretsmanager.DeleteSecret',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerDeleteSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerDeleteSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.DeleteSecret'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerDeleteSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerDeleteSecretMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerDescribeSecretMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.DescribeSecret',
    '/#X-Amz-Target=secretsmanager.DescribeSecret',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerDescribeSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerDescribeSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.DescribeSecret'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerDescribeSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerDescribeSecretMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerGetRandomPasswordMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.GetRandomPassword',
    '/#X-Amz-Target=secretsmanager.GetRandomPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerGetRandomPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerGetRandomPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.GetRandomPassword'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerGetRandomPassword<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerGetRandomPasswordMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerGetResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.GetResourcePolicy',
    '/#X-Amz-Target=secretsmanager.GetResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerGetResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerGetResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.GetResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerGetResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerGetResourcePolicyMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerGetSecretValueMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.GetSecretValue',
    '/#X-Amz-Target=secretsmanager.GetSecretValue',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerGetSecretValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerGetSecretValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.GetSecretValue'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerGetSecretValue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerGetSecretValueMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerListSecretVersionIdsMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.ListSecretVersionIds',
    '/#X-Amz-Target=secretsmanager.ListSecretVersionIds',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerListSecretVersionIdsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerListSecretVersionIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=secretsmanager.ListSecretVersionIds'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerListSecretVersionIds<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']>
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
                (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerListSecretVersionIdsMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerListSecretsMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.ListSecrets',
    '/#X-Amz-Target=secretsmanager.ListSecrets',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerListSecretsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerListSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.ListSecrets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerListSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerListSecretsMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerPutResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.PutResourcePolicy',
    '/#X-Amz-Target=secretsmanager.PutResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerPutResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerPutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.PutResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerPutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerPutResourcePolicyMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerPutSecretValueMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.PutSecretValue',
    '/#X-Amz-Target=secretsmanager.PutSecretValue',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerPutSecretValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerPutSecretValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.PutSecretValue'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerPutSecretValue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerPutSecretValueMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerRemoveRegionsFromReplicationMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication',
    '/#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerRemoveRegionsFromReplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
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
          (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerRemoveRegionsFromReplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerRemoveRegionsFromReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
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
                (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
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
      getPostXAmzTargetSecretsmanagerRemoveRegionsFromReplicationMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerReplicateSecretToRegionsMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.ReplicateSecretToRegions',
    '/#X-Amz-Target=secretsmanager.ReplicateSecretToRegions',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerReplicateSecretToRegionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerReplicateSecretToRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=secretsmanager.ReplicateSecretToRegions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerReplicateSecretToRegions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']>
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
                (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerReplicateSecretToRegionsMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerRestoreSecretMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.RestoreSecret',
    '/#X-Amz-Target=secretsmanager.RestoreSecret',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerRestoreSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerRestoreSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.RestoreSecret'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerRestoreSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerRestoreSecretMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerRotateSecretMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.RotateSecret',
    '/#X-Amz-Target=secretsmanager.RotateSecret',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerRotateSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerRotateSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.RotateSecret'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerRotateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerRotateSecretMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerStopReplicationToReplicaMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.StopReplicationToReplica',
    '/#X-Amz-Target=secretsmanager.StopReplicationToReplica',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerStopReplicationToReplicaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerStopReplicationToReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=secretsmanager.StopReplicationToReplica'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerStopReplicationToReplica<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']>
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
                (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerStopReplicationToReplicaMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerTagResourceMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.TagResource',
    '/#X-Amz-Target=secretsmanager.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerTagResourceMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.UntagResource',
    '/#X-Amz-Target=secretsmanager.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerUntagResourceMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerUpdateSecretMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.UpdateSecret',
    '/#X-Amz-Target=secretsmanager.UpdateSecret',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerUpdateSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerUpdateSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=secretsmanager.UpdateSecret'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerUpdateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerUpdateSecretMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerUpdateSecretVersionStageMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.UpdateSecretVersionStage',
    '/#X-Amz-Target=secretsmanager.UpdateSecretVersionStage',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerUpdateSecretVersionStageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerUpdateSecretVersionStageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=secretsmanager.UpdateSecretVersionStage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerUpdateSecretVersionStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']>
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
                (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerUpdateSecretVersionStageMutationOptions<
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

export function getPostXAmzTargetSecretsmanagerValidateResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=secretsmanager.ValidateResourcePolicy',
    '/#X-Amz-Target=secretsmanager.ValidateResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetSecretsmanagerValidateResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSecretsmanagerValidateResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=secretsmanager.ValidateResourcePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetSecretsmanagerValidateResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']>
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
                (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetSecretsmanagerValidateResourcePolicyMutationOptions<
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
