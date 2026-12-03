import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSMigrationHubAssociateCreatedArtifactKey() {
  return ['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact'] as const
}

export function getXAmzTargetAWSMigrationHubAssociateDiscoveredResourceKey() {
  return ['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource'] as const
}

export function getXAmzTargetAWSMigrationHubCreateProgressUpdateStreamKey() {
  return ['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream'] as const
}

export function getXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamKey() {
  return ['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream'] as const
}

export function getXAmzTargetAWSMigrationHubDescribeApplicationStateKey() {
  return ['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState'] as const
}

export function getXAmzTargetAWSMigrationHubDescribeMigrationTaskKey() {
  return ['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask'] as const
}

export function getXAmzTargetAWSMigrationHubDisassociateCreatedArtifactKey() {
  return ['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact'] as const
}

export function getXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceKey() {
  return ['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource'] as const
}

export function getXAmzTargetAWSMigrationHubImportMigrationTaskKey() {
  return ['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask'] as const
}

export function getXAmzTargetAWSMigrationHubListApplicationStatesKey() {
  return ['#X-Amz-Target=AWSMigrationHub.ListApplicationStates'] as const
}

export function getXAmzTargetAWSMigrationHubListCreatedArtifactsKey() {
  return ['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts'] as const
}

export function getXAmzTargetAWSMigrationHubListDiscoveredResourcesKey() {
  return ['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources'] as const
}

export function getXAmzTargetAWSMigrationHubListMigrationTasksKey() {
  return ['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks'] as const
}

export function getXAmzTargetAWSMigrationHubListProgressUpdateStreamsKey() {
  return ['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams'] as const
}

export function getXAmzTargetAWSMigrationHubNotifyApplicationStateKey() {
  return ['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState'] as const
}

export function getXAmzTargetAWSMigrationHubNotifyMigrationTaskStateKey() {
  return ['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState'] as const
}

export function getXAmzTargetAWSMigrationHubPutResourceAttributesKey() {
  return ['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes'] as const
}

export function getPostXAmzTargetAWSMigrationHubAssociateCreatedArtifactKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact',
    '/#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubAssociateCreatedArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubAssociateCreatedArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubAssociateDiscoveredResourceKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource',
    '/#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubAssociateDiscoveredResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubAssociateDiscoveredResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubCreateProgressUpdateStreamKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream',
    '/#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubCreateProgressUpdateStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubCreateProgressUpdateStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream',
    '/#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubDeleteProgressUpdateStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubDescribeApplicationStateKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DescribeApplicationState',
    '/#X-Amz-Target=AWSMigrationHub.DescribeApplicationState',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubDescribeApplicationState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubDescribeApplicationStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.DescribeApplicationState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubDescribeMigrationTaskKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask',
    '/#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubDescribeMigrationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubDescribeMigrationTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubDisassociateCreatedArtifactKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact',
    '/#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubDisassociateCreatedArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubDisassociateCreatedArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource',
    '/#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubDisassociateDiscoveredResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubImportMigrationTaskKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ImportMigrationTask',
    '/#X-Amz-Target=AWSMigrationHub.ImportMigrationTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubImportMigrationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubImportMigrationTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.ImportMigrationTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubListApplicationStatesKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListApplicationStates',
    '/#X-Amz-Target=AWSMigrationHub.ListApplicationStates',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubListApplicationStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubListApplicationStatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.ListApplicationStates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubListCreatedArtifactsKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts',
    '/#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubListCreatedArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubListCreatedArtifactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubListDiscoveredResourcesKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources',
    '/#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubListDiscoveredResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubListDiscoveredResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubListMigrationTasksKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListMigrationTasks',
    '/#X-Amz-Target=AWSMigrationHub.ListMigrationTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubListMigrationTasks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubListMigrationTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.ListMigrationTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubListProgressUpdateStreamsKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
    '/#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubListProgressUpdateStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubListProgressUpdateStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubNotifyApplicationStateKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.NotifyApplicationState',
    '/#X-Amz-Target=AWSMigrationHub.NotifyApplicationState',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubNotifyApplicationState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubNotifyApplicationStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.NotifyApplicationState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubNotifyMigrationTaskStateKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState',
    '/#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubNotifyMigrationTaskState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubNotifyMigrationTaskStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMigrationHubPutResourceAttributesKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.PutResourceAttributes',
    '/#X-Amz-Target=AWSMigrationHub.PutResourceAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMigrationHubPutResourceAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMigrationHubPutResourceAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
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
              (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMigrationHub.PutResourceAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
