import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Key() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironments'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipKey() {
  return [
    '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership',
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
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
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
