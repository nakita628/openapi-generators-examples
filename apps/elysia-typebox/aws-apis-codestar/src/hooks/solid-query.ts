import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetCodeStar20170419AssociateTeamMemberMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
    '/#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419AssociateTeamMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419AssociateTeamMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeStar_20170419.AssociateTeamMember'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419AssociateTeamMember<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.AssociateTeamMember']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419AssociateTeamMemberMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419CreateProjectMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.CreateProject',
    '/#X-Amz-Target=CodeStar_20170419.CreateProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419CreateProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419CreateProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.CreateProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419CreateProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateProject']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419CreateProjectMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419CreateUserProfileMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
    '/#X-Amz-Target=CodeStar_20170419.CreateUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419CreateUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419CreateUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeStar_20170419.CreateUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419CreateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.CreateUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419CreateUserProfileMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419DeleteProjectMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DeleteProject',
    '/#X-Amz-Target=CodeStar_20170419.DeleteProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419DeleteProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419DeleteProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.DeleteProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419DeleteProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteProject']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419DeleteProjectMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419DeleteUserProfileMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DeleteUserProfile',
    '/#X-Amz-Target=CodeStar_20170419.DeleteUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419DeleteUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419DeleteUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeStar_20170419.DeleteUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419DeleteUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DeleteUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419DeleteUserProfileMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419DescribeProjectMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DescribeProject',
    '/#X-Amz-Target=CodeStar_20170419.DescribeProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419DescribeProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419DescribeProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.DescribeProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419DescribeProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeProject']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419DescribeProjectMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419DescribeUserProfileMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
    '/#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419DescribeUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419DescribeUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeStar_20170419.DescribeUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419DescribeUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DescribeUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419DescribeUserProfileMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419DisassociateTeamMemberMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember',
    '/#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419DisassociateTeamMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419DisassociateTeamMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419DisassociateTeamMember<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419DisassociateTeamMemberMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419ListProjectsMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListProjects',
    '/#X-Amz-Target=CodeStar_20170419.ListProjects',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419ListProjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419ListProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.ListProjects'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419ListProjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListProjects']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419ListProjectsMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419ListResourcesMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListResources',
    '/#X-Amz-Target=CodeStar_20170419.ListResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419ListResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419ListResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.ListResources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419ListResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListResources']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419ListResourcesMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419ListTagsForProjectMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
    '/#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419ListTagsForProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419ListTagsForProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeStar_20170419.ListTagsForProject'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419ListTagsForProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTagsForProject']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419ListTagsForProjectMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419ListTeamMembersMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListTeamMembers',
    '/#X-Amz-Target=CodeStar_20170419.ListTeamMembers',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419ListTeamMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419ListTeamMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.ListTeamMembers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419ListTeamMembers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListTeamMembers']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419ListTeamMembersMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419ListUserProfilesMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.ListUserProfiles',
    '/#X-Amz-Target=CodeStar_20170419.ListUserProfiles',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419ListUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419ListUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.ListUserProfiles'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419ListUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.ListUserProfiles']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419ListUserProfilesMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419TagProjectMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.TagProject',
    '/#X-Amz-Target=CodeStar_20170419.TagProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419TagProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419TagProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.TagProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419TagProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.TagProject']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419TagProjectMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419UntagProjectMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.UntagProject',
    '/#X-Amz-Target=CodeStar_20170419.UntagProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419UntagProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419UntagProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.UntagProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419UntagProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UntagProject']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419UntagProjectMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419UpdateProjectMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.UpdateProject',
    '/#X-Amz-Target=CodeStar_20170419.UpdateProject',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419UpdateProjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419UpdateProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.UpdateProject'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419UpdateProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateProject']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419UpdateProjectMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419UpdateTeamMemberMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.UpdateTeamMember',
    '/#X-Amz-Target=CodeStar_20170419.UpdateTeamMember',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419UpdateTeamMemberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419UpdateTeamMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419UpdateTeamMember<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateTeamMember']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419UpdateTeamMemberMutationOptions<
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

export function getPostXAmzTargetCodeStar20170419UpdateUserProfileMutationKey() {
  return [
    '#X-Amz-Target=CodeStar_20170419.UpdateUserProfile',
    '/#X-Amz-Target=CodeStar_20170419.UpdateUserProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeStar20170419UpdateUserProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeStar20170419UpdateUserProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeStar_20170419.UpdateUserProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeStar20170419UpdateUserProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']>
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
                (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeStar_20170419.UpdateUserProfile']['post']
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
    const mutationDefaults = getPostXAmzTargetCodeStar20170419UpdateUserProfileMutationOptions<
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
