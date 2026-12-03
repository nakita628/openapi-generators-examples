import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSIdentityStoreCreateGroupKey() {
  return ['#X-Amz-Target=AWSIdentityStore.CreateGroup'] as const
}

export function getXAmzTargetAWSIdentityStoreCreateGroupMembershipKey() {
  return ['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership'] as const
}

export function getXAmzTargetAWSIdentityStoreCreateUserKey() {
  return ['#X-Amz-Target=AWSIdentityStore.CreateUser'] as const
}

export function getXAmzTargetAWSIdentityStoreDeleteGroupKey() {
  return ['#X-Amz-Target=AWSIdentityStore.DeleteGroup'] as const
}

export function getXAmzTargetAWSIdentityStoreDeleteGroupMembershipKey() {
  return ['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership'] as const
}

export function getXAmzTargetAWSIdentityStoreDeleteUserKey() {
  return ['#X-Amz-Target=AWSIdentityStore.DeleteUser'] as const
}

export function getXAmzTargetAWSIdentityStoreDescribeGroupKey() {
  return ['#X-Amz-Target=AWSIdentityStore.DescribeGroup'] as const
}

export function getXAmzTargetAWSIdentityStoreDescribeGroupMembershipKey() {
  return ['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership'] as const
}

export function getXAmzTargetAWSIdentityStoreDescribeUserKey() {
  return ['#X-Amz-Target=AWSIdentityStore.DescribeUser'] as const
}

export function getXAmzTargetAWSIdentityStoreGetGroupIdKey() {
  return ['#X-Amz-Target=AWSIdentityStore.GetGroupId'] as const
}

export function getXAmzTargetAWSIdentityStoreGetGroupMembershipIdKey() {
  return ['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId'] as const
}

export function getXAmzTargetAWSIdentityStoreGetUserIdKey() {
  return ['#X-Amz-Target=AWSIdentityStore.GetUserId'] as const
}

export function getXAmzTargetAWSIdentityStoreIsMemberInGroupsKey() {
  return ['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups'] as const
}

export function getXAmzTargetAWSIdentityStoreListGroupMembershipsKey() {
  return ['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships'] as const
}

export function getXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberKey() {
  return ['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember'] as const
}

export function getXAmzTargetAWSIdentityStoreListGroupsKey() {
  return ['#X-Amz-Target=AWSIdentityStore.ListGroups'] as const
}

export function getXAmzTargetAWSIdentityStoreListUsersKey() {
  return ['#X-Amz-Target=AWSIdentityStore.ListUsers'] as const
}

export function getXAmzTargetAWSIdentityStoreUpdateGroupKey() {
  return ['#X-Amz-Target=AWSIdentityStore.UpdateGroup'] as const
}

export function getXAmzTargetAWSIdentityStoreUpdateUserKey() {
  return ['#X-Amz-Target=AWSIdentityStore.UpdateUser'] as const
}

export function getPostXAmzTargetAWSIdentityStoreCreateGroupKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.CreateGroup',
    '/#X-Amz-Target=AWSIdentityStore.CreateGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreCreateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreCreateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.CreateGroup'].post(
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

export function getPostXAmzTargetAWSIdentityStoreCreateGroupMembershipKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.CreateGroupMembership',
    '/#X-Amz-Target=AWSIdentityStore.CreateGroupMembership',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreCreateGroupMembership<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreCreateGroupMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIdentityStore.CreateGroupMembership'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIdentityStoreCreateUserKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.CreateUser',
    '/#X-Amz-Target=AWSIdentityStore.CreateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreCreateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.CreateUser'].post(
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

export function getPostXAmzTargetAWSIdentityStoreDeleteGroupKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DeleteGroup',
    '/#X-Amz-Target=AWSIdentityStore.DeleteGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreDeleteGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreDeleteGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.DeleteGroup'].post(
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

export function getPostXAmzTargetAWSIdentityStoreDeleteGroupMembershipKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership',
    '/#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreDeleteGroupMembership<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreDeleteGroupMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIdentityStoreDeleteUserKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DeleteUser',
    '/#X-Amz-Target=AWSIdentityStore.DeleteUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreDeleteUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.DeleteUser'].post(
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

export function getPostXAmzTargetAWSIdentityStoreDescribeGroupKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DescribeGroup',
    '/#X-Amz-Target=AWSIdentityStore.DescribeGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreDescribeGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreDescribeGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.DescribeGroup'].post(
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

export function getPostXAmzTargetAWSIdentityStoreDescribeGroupMembershipKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership',
    '/#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreDescribeGroupMembership<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreDescribeGroupMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIdentityStoreDescribeUserKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DescribeUser',
    '/#X-Amz-Target=AWSIdentityStore.DescribeUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreDescribeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreDescribeUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.DescribeUser'].post(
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

export function getPostXAmzTargetAWSIdentityStoreGetGroupIdKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.GetGroupId',
    '/#X-Amz-Target=AWSIdentityStore.GetGroupId',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreGetGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreGetGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.GetGroupId'].post(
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

export function getPostXAmzTargetAWSIdentityStoreGetGroupMembershipIdKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
    '/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreGetGroupMembershipId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreGetGroupMembershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIdentityStoreGetUserIdKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.GetUserId',
    '/#X-Amz-Target=AWSIdentityStore.GetUserId',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreGetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreGetUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.GetUserId'].post(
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

export function getPostXAmzTargetAWSIdentityStoreIsMemberInGroupsKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
    '/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreIsMemberInGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreIsMemberInGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIdentityStore.IsMemberInGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIdentityStoreListGroupMembershipsKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.ListGroupMemberships',
    '/#X-Amz-Target=AWSIdentityStore.ListGroupMemberships',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreListGroupMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreListGroupMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIdentityStore.ListGroupMemberships'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
    '/#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreListGroupMembershipsForMember<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIdentityStoreListGroupsKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.ListGroups',
    '/#X-Amz-Target=AWSIdentityStore.ListGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreListGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreListGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.ListGroups'].post(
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

export function getPostXAmzTargetAWSIdentityStoreListUsersKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.ListUsers',
    '/#X-Amz-Target=AWSIdentityStore.ListUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreListUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.ListUsers'].post(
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

export function getPostXAmzTargetAWSIdentityStoreUpdateGroupKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.UpdateGroup',
    '/#X-Amz-Target=AWSIdentityStore.UpdateGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreUpdateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreUpdateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.UpdateGroup'].post(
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

export function getPostXAmzTargetAWSIdentityStoreUpdateUserKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.UpdateUser',
    '/#X-Amz-Target=AWSIdentityStore.UpdateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIdentityStoreUpdateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIdentityStoreUpdateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.UpdateUser'].post(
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
