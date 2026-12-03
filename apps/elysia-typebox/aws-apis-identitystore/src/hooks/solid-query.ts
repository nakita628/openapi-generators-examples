import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSIdentityStoreCreateGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.CreateGroup',
    '/#X-Amz-Target=AWSIdentityStore.CreateGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreCreateGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreCreateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.CreateGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreCreateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreCreateGroupMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreCreateGroupMembershipMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.CreateGroupMembership',
    '/#X-Amz-Target=AWSIdentityStore.CreateGroupMembership',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreCreateGroupMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreCreateGroupMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIdentityStore.CreateGroupMembership'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreCreateGroupMembership<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']>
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
                (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateGroupMembership']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreCreateGroupMembershipMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreCreateUserMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.CreateUser',
    '/#X-Amz-Target=AWSIdentityStore.CreateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreCreateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.CreateUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.CreateUser']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreCreateUserMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreDeleteGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DeleteGroup',
    '/#X-Amz-Target=AWSIdentityStore.DeleteGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreDeleteGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreDeleteGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.DeleteGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreDeleteGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreDeleteGroupMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreDeleteGroupMembershipMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership',
    '/#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreDeleteGroupMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreDeleteGroupMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreDeleteGroupMembership<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']>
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
                (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreDeleteGroupMembershipMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreDeleteUserMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DeleteUser',
    '/#X-Amz-Target=AWSIdentityStore.DeleteUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.DeleteUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DeleteUser']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreDeleteUserMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreDescribeGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DescribeGroup',
    '/#X-Amz-Target=AWSIdentityStore.DescribeGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreDescribeGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreDescribeGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.DescribeGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreDescribeGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreDescribeGroupMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreDescribeGroupMembershipMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership',
    '/#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreDescribeGroupMembershipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreDescribeGroupMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreDescribeGroupMembership<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']>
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
                (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership']['post']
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
      getPostXAmzTargetAWSIdentityStoreDescribeGroupMembershipMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreDescribeUserMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.DescribeUser',
    '/#X-Amz-Target=AWSIdentityStore.DescribeUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreDescribeUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreDescribeUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.DescribeUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreDescribeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.DescribeUser']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreDescribeUserMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreGetGroupIdMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.GetGroupId',
    '/#X-Amz-Target=AWSIdentityStore.GetGroupId',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreGetGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreGetGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.GetGroupId'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreGetGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupId']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreGetGroupIdMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreGetGroupMembershipIdMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
    '/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreGetGroupMembershipIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreGetGroupMembershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreGetGroupMembershipId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']>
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
                (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreGetGroupMembershipIdMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreGetUserIdMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.GetUserId',
    '/#X-Amz-Target=AWSIdentityStore.GetUserId',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreGetUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreGetUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.GetUserId'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreGetUserId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.GetUserId']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreGetUserIdMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreIsMemberInGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
    '/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreIsMemberInGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreIsMemberInGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreIsMemberInGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.IsMemberInGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreIsMemberInGroupsMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreListGroupMembershipsMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.ListGroupMemberships',
    '/#X-Amz-Target=AWSIdentityStore.ListGroupMemberships',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreListGroupMembershipsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreListGroupMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIdentityStore.ListGroupMemberships'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreListGroupMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']>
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
                (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMemberships']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreListGroupMembershipsMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
    '/#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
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
          (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreListGroupMembershipsForMember<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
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
                (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember']['post']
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
      getPostXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreListGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.ListGroups',
    '/#X-Amz-Target=AWSIdentityStore.ListGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreListGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreListGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.ListGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreListGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreListGroupsMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreListUsersMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.ListUsers',
    '/#X-Amz-Target=AWSIdentityStore.ListUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreListUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreListUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.ListUsers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.ListUsers']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreListUsersMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreUpdateGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.UpdateGroup',
    '/#X-Amz-Target=AWSIdentityStore.UpdateGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreUpdateGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreUpdateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.UpdateGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreUpdateGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreUpdateGroupMutationOptions<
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

export function getPostXAmzTargetAWSIdentityStoreUpdateUserMutationKey() {
  return [
    '#X-Amz-Target=AWSIdentityStore.UpdateUser',
    '/#X-Amz-Target=AWSIdentityStore.UpdateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIdentityStoreUpdateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIdentityStoreUpdateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSIdentityStore.UpdateUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIdentityStoreUpdateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIdentityStore.UpdateUser']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSIdentityStoreUpdateUserMutationOptions<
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
