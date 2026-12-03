import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSMigrationHubAssociateCreatedArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact',
    '/#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubAssociateCreatedArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubAssociateCreatedArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubAssociateCreatedArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateCreatedArtifact']['post']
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
      getPostXAmzTargetAWSMigrationHubAssociateCreatedArtifactMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubAssociateDiscoveredResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource',
    '/#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubAssociateDiscoveredResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubAssociateDiscoveredResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubAssociateDiscoveredResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.AssociateDiscoveredResource']['post']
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
      getPostXAmzTargetAWSMigrationHubAssociateDiscoveredResourceMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubCreateProgressUpdateStreamMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream',
    '/#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubCreateProgressUpdateStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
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
          (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubCreateProgressUpdateStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubCreateProgressUpdateStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.CreateProgressUpdateStream']['post']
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
      getPostXAmzTargetAWSMigrationHubCreateProgressUpdateStreamMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream',
    '/#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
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
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubDeleteProgressUpdateStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DeleteProgressUpdateStream']['post']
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
      getPostXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubDescribeApplicationStateMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DescribeApplicationState',
    '/#X-Amz-Target=AWSMigrationHub.DescribeApplicationState',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubDescribeApplicationStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubDescribeApplicationStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.DescribeApplicationState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubDescribeApplicationState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeApplicationState']['post']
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
      getPostXAmzTargetAWSMigrationHubDescribeApplicationStateMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubDescribeMigrationTaskMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask',
    '/#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubDescribeMigrationTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubDescribeMigrationTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubDescribeMigrationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DescribeMigrationTask']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMigrationHubDescribeMigrationTaskMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubDisassociateCreatedArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact',
    '/#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubDisassociateCreatedArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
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
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubDisassociateCreatedArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubDisassociateCreatedArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateCreatedArtifact']['post']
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
      getPostXAmzTargetAWSMigrationHubDisassociateCreatedArtifactMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource',
    '/#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubDisassociateDiscoveredResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.DisassociateDiscoveredResource']['post']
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
      getPostXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubImportMigrationTaskMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ImportMigrationTask',
    '/#X-Amz-Target=AWSMigrationHub.ImportMigrationTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubImportMigrationTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubImportMigrationTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.ImportMigrationTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubImportMigrationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ImportMigrationTask']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMigrationHubImportMigrationTaskMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubListApplicationStatesMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListApplicationStates',
    '/#X-Amz-Target=AWSMigrationHub.ListApplicationStates',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubListApplicationStatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubListApplicationStatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.ListApplicationStates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubListApplicationStates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListApplicationStates']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMigrationHubListApplicationStatesMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubListCreatedArtifactsMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts',
    '/#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubListCreatedArtifactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubListCreatedArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubListCreatedArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListCreatedArtifacts']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMigrationHubListCreatedArtifactsMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubListDiscoveredResourcesMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources',
    '/#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubListDiscoveredResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubListDiscoveredResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubListDiscoveredResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListDiscoveredResources']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMigrationHubListDiscoveredResourcesMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubListMigrationTasksMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListMigrationTasks',
    '/#X-Amz-Target=AWSMigrationHub.ListMigrationTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubListMigrationTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubListMigrationTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubListMigrationTasks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListMigrationTasks']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMigrationHubListMigrationTasksMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubListProgressUpdateStreamsMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
    '/#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubListProgressUpdateStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubListProgressUpdateStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubListProgressUpdateStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams']['post']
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
      getPostXAmzTargetAWSMigrationHubListProgressUpdateStreamsMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubNotifyApplicationStateMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.NotifyApplicationState',
    '/#X-Amz-Target=AWSMigrationHub.NotifyApplicationState',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubNotifyApplicationStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubNotifyApplicationStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.NotifyApplicationState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubNotifyApplicationState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyApplicationState']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMigrationHubNotifyApplicationStateMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubNotifyMigrationTaskStateMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState',
    '/#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubNotifyMigrationTaskStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubNotifyMigrationTaskStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubNotifyMigrationTaskState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.NotifyMigrationTaskState']['post']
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
      getPostXAmzTargetAWSMigrationHubNotifyMigrationTaskStateMutationOptions<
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

export function getPostXAmzTargetAWSMigrationHubPutResourceAttributesMutationKey() {
  return [
    '#X-Amz-Target=AWSMigrationHub.PutResourceAttributes',
    '/#X-Amz-Target=AWSMigrationHub.PutResourceAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMigrationHubPutResourceAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMigrationHubPutResourceAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMigrationHub.PutResourceAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMigrationHubPutResourceAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMigrationHub.PutResourceAttributes']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMigrationHubPutResourceAttributesMutationOptions<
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
