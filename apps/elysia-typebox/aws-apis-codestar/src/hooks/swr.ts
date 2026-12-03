import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetCodeStar20170419AssociateTeamMemberKey() {
  return ['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember'] as const
}

export function getXAmzTargetCodeStar20170419CreateProjectKey() {
  return ['#X-Amz-Target=CodeStar_20170419.CreateProject'] as const
}

export function getXAmzTargetCodeStar20170419CreateUserProfileKey() {
  return ['#X-Amz-Target=CodeStar_20170419.CreateUserProfile'] as const
}

export function getXAmzTargetCodeStar20170419DeleteProjectKey() {
  return ['#X-Amz-Target=CodeStar_20170419.DeleteProject'] as const
}

export function getXAmzTargetCodeStar20170419DeleteUserProfileKey() {
  return ['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile'] as const
}

export function getXAmzTargetCodeStar20170419DescribeProjectKey() {
  return ['#X-Amz-Target=CodeStar_20170419.DescribeProject'] as const
}

export function getXAmzTargetCodeStar20170419DescribeUserProfileKey() {
  return ['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile'] as const
}

export function getXAmzTargetCodeStar20170419DisassociateTeamMemberKey() {
  return ['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember'] as const
}

export function getXAmzTargetCodeStar20170419ListProjectsKey() {
  return ['#X-Amz-Target=CodeStar_20170419.ListProjects'] as const
}

export function getXAmzTargetCodeStar20170419ListResourcesKey() {
  return ['#X-Amz-Target=CodeStar_20170419.ListResources'] as const
}

export function getXAmzTargetCodeStar20170419ListTagsForProjectKey() {
  return ['#X-Amz-Target=CodeStar_20170419.ListTagsForProject'] as const
}

export function getXAmzTargetCodeStar20170419ListTeamMembersKey() {
  return ['#X-Amz-Target=CodeStar_20170419.ListTeamMembers'] as const
}

export function getXAmzTargetCodeStar20170419ListUserProfilesKey() {
  return ['#X-Amz-Target=CodeStar_20170419.ListUserProfiles'] as const
}

export function getXAmzTargetCodeStar20170419TagProjectKey() {
  return ['#X-Amz-Target=CodeStar_20170419.TagProject'] as const
}

export function getXAmzTargetCodeStar20170419UntagProjectKey() {
  return ['#X-Amz-Target=CodeStar_20170419.UntagProject'] as const
}

export function getXAmzTargetCodeStar20170419UpdateProjectKey() {
  return ['#X-Amz-Target=CodeStar_20170419.UpdateProject'] as const
}

export function getXAmzTargetCodeStar20170419UpdateTeamMemberKey() {
  return ['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember'] as const
}

export function getXAmzTargetCodeStar20170419UpdateUserProfileKey() {
  return ['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile'] as const
}

export function getPostXAmzTargetCodeStar20170419AssociateTeamMemberKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
    '/#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419AssociateTeamMember<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419AssociateTeamMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.AssociateTeamMember'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419CreateProjectKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.CreateProject',
    '/#X-Amz-Target=CodeStar_20170419.CreateProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419CreateProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419CreateProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.CreateProject'].post(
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

export function getPostXAmzTargetCodeStar20170419CreateUserProfileKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
    '/#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419CreateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419CreateUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.CreateUserProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419DeleteProjectKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DeleteProject',
    '/#X-Amz-Target=CodeStar_20170419.DeleteProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419DeleteProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419DeleteProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.DeleteProject'].post(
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

export function getPostXAmzTargetCodeStar20170419DeleteUserProfileKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DeleteUserProfile',
    '/#X-Amz-Target=CodeStar_20170419.DeleteUserProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419DeleteUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419DeleteUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.DeleteUserProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419DescribeProjectKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DescribeProject',
    '/#X-Amz-Target=CodeStar_20170419.DescribeProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419DescribeProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419DescribeProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.DescribeProject'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419DescribeUserProfileKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
    '/#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419DescribeUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419DescribeUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.DescribeUserProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419DisassociateTeamMemberKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember',
    '/#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419DisassociateTeamMember<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419DisassociateTeamMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419ListProjectsKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListProjects',
    '/#X-Amz-Target=CodeStar_20170419.ListProjects',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419ListProjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419ListProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.ListProjects'].post(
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

export function getPostXAmzTargetCodeStar20170419ListResourcesKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListResources',
    '/#X-Amz-Target=CodeStar_20170419.ListResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419ListResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419ListResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.ListResources'].post(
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

export function getPostXAmzTargetCodeStar20170419ListTagsForProjectKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
    '/#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419ListTagsForProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419ListTagsForProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.ListTagsForProject'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419ListTeamMembersKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListTeamMembers',
    '/#X-Amz-Target=CodeStar_20170419.ListTeamMembers',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419ListTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419ListTeamMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.ListTeamMembers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419ListUserProfilesKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListUserProfiles',
    '/#X-Amz-Target=CodeStar_20170419.ListUserProfiles',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419ListUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419ListUserProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.ListUserProfiles'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419TagProjectKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.TagProject',
    '/#X-Amz-Target=CodeStar_20170419.TagProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419TagProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419TagProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.TagProject'].post(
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

export function getPostXAmzTargetCodeStar20170419UntagProjectKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.UntagProject',
    '/#X-Amz-Target=CodeStar_20170419.UntagProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419UntagProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419UntagProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.UntagProject'].post(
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

export function getPostXAmzTargetCodeStar20170419UpdateProjectKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.UpdateProject',
    '/#X-Amz-Target=CodeStar_20170419.UpdateProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419UpdateProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419UpdateProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.UpdateProject'].post(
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

export function getPostXAmzTargetCodeStar20170419UpdateTeamMemberKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.UpdateTeamMember',
    '/#X-Amz-Target=CodeStar_20170419.UpdateTeamMember',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419UpdateTeamMember<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419UpdateTeamMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.UpdateTeamMember'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeStar20170419UpdateUserProfileKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.UpdateUserProfile',
    '/#X-Amz-Target=CodeStar_20170419.UpdateUserProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeStar20170419UpdateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeStar20170419UpdateUserProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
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
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeStar_20170419.UpdateUserProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
