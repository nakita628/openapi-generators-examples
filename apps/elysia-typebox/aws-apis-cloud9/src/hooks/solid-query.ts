import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Key() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
  ] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment'] as const
}

export function getXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipKey() {
  return ['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership'] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2MutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2MutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMutationOptions<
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipMutationKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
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
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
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
                (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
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
      getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipMutationOptions<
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
