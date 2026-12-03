import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetSecretsmanagerCancelRotateSecretKey() {
  return [
    '#X-Amz-Target=secretsmanager.CancelRotateSecret',
    '/#X-Amz-Target=secretsmanager.CancelRotateSecret',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerCancelRotateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerCancelRotateSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.CancelRotateSecret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=secretsmanager.CancelRotateSecret'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSecretsmanagerCreateSecretKey() {
  return [
    '#X-Amz-Target=secretsmanager.CreateSecret',
    '/#X-Amz-Target=secretsmanager.CreateSecret',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerCreateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerCreateSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']>[1]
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
              (typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.CreateSecret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.CreateSecret'].post(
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

export function getPostXAmzTargetSecretsmanagerDeleteResourcePolicyKey() {
  return [
    '#X-Amz-Target=secretsmanager.DeleteResourcePolicy',
    '/#X-Amz-Target=secretsmanager.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerDeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerDeleteResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DeleteResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=secretsmanager.DeleteResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSecretsmanagerDeleteSecretKey() {
  return [
    '#X-Amz-Target=secretsmanager.DeleteSecret',
    '/#X-Amz-Target=secretsmanager.DeleteSecret',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerDeleteSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerDeleteSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']>[1]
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
              (typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DeleteSecret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.DeleteSecret'].post(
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

export function getPostXAmzTargetSecretsmanagerDescribeSecretKey() {
  return [
    '#X-Amz-Target=secretsmanager.DescribeSecret',
    '/#X-Amz-Target=secretsmanager.DescribeSecret',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerDescribeSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerDescribeSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.DescribeSecret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.DescribeSecret'].post(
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

export function getPostXAmzTargetSecretsmanagerGetRandomPasswordKey() {
  return [
    '#X-Amz-Target=secretsmanager.GetRandomPassword',
    '/#X-Amz-Target=secretsmanager.GetRandomPassword',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerGetRandomPassword<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerGetRandomPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetRandomPassword']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.GetRandomPassword'].post(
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

export function getPostXAmzTargetSecretsmanagerGetResourcePolicyKey() {
  return [
    '#X-Amz-Target=secretsmanager.GetResourcePolicy',
    '/#X-Amz-Target=secretsmanager.GetResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerGetResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerGetResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.GetResourcePolicy'].post(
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

export function getPostXAmzTargetSecretsmanagerGetSecretValueKey() {
  return [
    '#X-Amz-Target=secretsmanager.GetSecretValue',
    '/#X-Amz-Target=secretsmanager.GetSecretValue',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerGetSecretValue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerGetSecretValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.GetSecretValue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.GetSecretValue'].post(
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

export function getPostXAmzTargetSecretsmanagerListSecretVersionIdsKey() {
  return [
    '#X-Amz-Target=secretsmanager.ListSecretVersionIds',
    '/#X-Amz-Target=secretsmanager.ListSecretVersionIds',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerListSecretVersionIds<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerListSecretVersionIdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ListSecretVersionIds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=secretsmanager.ListSecretVersionIds'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSecretsmanagerListSecretsKey() {
  return [
    '#X-Amz-Target=secretsmanager.ListSecrets',
    '/#X-Amz-Target=secretsmanager.ListSecrets',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerListSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerListSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ListSecrets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.ListSecrets'].post(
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

export function getPostXAmzTargetSecretsmanagerPutResourcePolicyKey() {
  return [
    '#X-Amz-Target=secretsmanager.PutResourcePolicy',
    '/#X-Amz-Target=secretsmanager.PutResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerPutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerPutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.PutResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.PutResourcePolicy'].post(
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

export function getPostXAmzTargetSecretsmanagerPutSecretValueKey() {
  return [
    '#X-Amz-Target=secretsmanager.PutSecretValue',
    '/#X-Amz-Target=secretsmanager.PutSecretValue',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerPutSecretValue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerPutSecretValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.PutSecretValue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.PutSecretValue'].post(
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

export function getPostXAmzTargetSecretsmanagerRemoveRegionsFromReplicationKey() {
  return [
    '#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication',
    '/#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerRemoveRegionsFromReplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerRemoveRegionsFromReplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSecretsmanagerReplicateSecretToRegionsKey() {
  return [
    '#X-Amz-Target=secretsmanager.ReplicateSecretToRegions',
    '/#X-Amz-Target=secretsmanager.ReplicateSecretToRegions',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerReplicateSecretToRegions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerReplicateSecretToRegionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ReplicateSecretToRegions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=secretsmanager.ReplicateSecretToRegions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSecretsmanagerRestoreSecretKey() {
  return [
    '#X-Amz-Target=secretsmanager.RestoreSecret',
    '/#X-Amz-Target=secretsmanager.RestoreSecret',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerRestoreSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerRestoreSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RestoreSecret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.RestoreSecret'].post(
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

export function getPostXAmzTargetSecretsmanagerRotateSecretKey() {
  return [
    '#X-Amz-Target=secretsmanager.RotateSecret',
    '/#X-Amz-Target=secretsmanager.RotateSecret',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerRotateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerRotateSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']>[1]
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
              (typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.RotateSecret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.RotateSecret'].post(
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

export function getPostXAmzTargetSecretsmanagerStopReplicationToReplicaKey() {
  return [
    '#X-Amz-Target=secretsmanager.StopReplicationToReplica',
    '/#X-Amz-Target=secretsmanager.StopReplicationToReplica',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerStopReplicationToReplica<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerStopReplicationToReplicaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.StopReplicationToReplica']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=secretsmanager.StopReplicationToReplica'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSecretsmanagerTagResourceKey() {
  return [
    '#X-Amz-Target=secretsmanager.TagResource',
    '/#X-Amz-Target=secretsmanager.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.TagResource'].post(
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

export function getPostXAmzTargetSecretsmanagerUntagResourceKey() {
  return [
    '#X-Amz-Target=secretsmanager.UntagResource',
    '/#X-Amz-Target=secretsmanager.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.UntagResource'].post(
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

export function getPostXAmzTargetSecretsmanagerUpdateSecretKey() {
  return [
    '#X-Amz-Target=secretsmanager.UpdateSecret',
    '/#X-Amz-Target=secretsmanager.UpdateSecret',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerUpdateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerUpdateSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']>[1]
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
              (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecret']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=secretsmanager.UpdateSecret'].post(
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

export function getPostXAmzTargetSecretsmanagerUpdateSecretVersionStageKey() {
  return [
    '#X-Amz-Target=secretsmanager.UpdateSecretVersionStage',
    '/#X-Amz-Target=secretsmanager.UpdateSecretVersionStage',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerUpdateSecretVersionStage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerUpdateSecretVersionStageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.UpdateSecretVersionStage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=secretsmanager.UpdateSecretVersionStage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSecretsmanagerValidateResourcePolicyKey() {
  return [
    '#X-Amz-Target=secretsmanager.ValidateResourcePolicy',
    '/#X-Amz-Target=secretsmanager.ValidateResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetSecretsmanagerValidateResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSecretsmanagerValidateResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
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
              (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=secretsmanager.ValidateResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=secretsmanager.ValidateResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
