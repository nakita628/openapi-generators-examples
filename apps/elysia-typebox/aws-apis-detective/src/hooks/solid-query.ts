import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getGraphKey() {
  return ['graph'] as const
}

export function getGraphsKey() {
  return ['graphs'] as const
}

export function getInvitationKey() {
  return ['invitation'] as const
}

export function getInvitationsKey() {
  return ['invitations'] as const
}

export function getMembershipKey() {
  return ['membership'] as const
}

export function getOrgsKey() {
  return ['orgs'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutInvitationMutationKey() {
  return ['invitation', '/invitation', 'PUT'] as const
}

export function getPutInvitationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitation.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitation.put>[0]
      options?: Parameters<typeof client.invitation.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitation.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutInvitation<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.invitation.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.invitation.put>[0]
            options?: Parameters<typeof client.invitation.put>[1]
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
    const mutationDefaults = getPutInvitationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphDatasourcesGetMutationKey() {
  return ['graph', '/graph/datasources/get', 'POST'] as const
}

export function getPostGraphDatasourcesGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graph.datasources.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graph.datasources.get.post>[0]
      options?: Parameters<typeof client.graph.datasources.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphDatasourcesGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.datasources.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphDatasourcesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.graph.datasources.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.graph.datasources.get.post>[0]
            options?: Parameters<typeof client.graph.datasources.get.post>[1]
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
    const mutationDefaults = getPostGraphDatasourcesGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMembershipDatasourcesGetMutationKey() {
  return ['membership', '/membership/datasources/get', 'POST'] as const
}

export function getPostMembershipDatasourcesGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.membership.datasources.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.membership.datasources.get.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.membership.datasources.get.post>[0]
      options?: Parameters<typeof client.membership.datasources.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembershipDatasourcesGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.membership.datasources.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMembershipDatasourcesGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.membership.datasources.get.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.membership.datasources.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.membership.datasources.get.post>[0]
            options?: Parameters<typeof client.membership.datasources.get.post>[1]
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
    const mutationDefaults = getPostMembershipDatasourcesGetMutationOptions<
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

export function getPostGraphMutationKey() {
  return ['graph', '/graph', 'POST'] as const
}

export function getPostGraphMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graph.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graph.post>[0]
      options?: Parameters<typeof client.graph.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.graph.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.graph.post>[0]
            options?: Parameters<typeof client.graph.post>[1]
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
    const mutationDefaults = getPostGraphMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphMembersMutationKey() {
  return ['graph', '/graph/members', 'POST'] as const
}

export function getPostGraphMembersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graph.members.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graph.members.post>[0]
      options?: Parameters<typeof client.graph.members.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphMembers<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.graph.members.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.graph.members.post>[0]
            options?: Parameters<typeof client.graph.members.post>[1]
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
    const mutationDefaults = getPostGraphMembersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphRemovalMutationKey() {
  return ['graph', '/graph/removal', 'POST'] as const
}

export function getPostGraphRemovalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.removal.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graph.removal.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graph.removal.post>[0]
      options?: Parameters<typeof client.graph.removal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphRemovalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.removal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphRemoval<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.removal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.graph.removal.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.graph.removal.post>[0]
            options?: Parameters<typeof client.graph.removal.post>[1]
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
    const mutationDefaults = getPostGraphRemovalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphMembersRemovalMutationKey() {
  return ['graph', '/graph/members/removal', 'POST'] as const
}

export function getPostGraphMembersRemovalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.removal.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graph.members.removal.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graph.members.removal.post>[0]
      options?: Parameters<typeof client.graph.members.removal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphMembersRemovalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.members.removal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphMembersRemoval<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.removal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.graph.members.removal.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.graph.members.removal.post>[0]
            options?: Parameters<typeof client.graph.members.removal.post>[1]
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
    const mutationDefaults = getPostGraphMembersRemovalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrgsDescribeOrganizationConfigurationMutationKey() {
  return ['orgs', '/orgs/describeOrganizationConfiguration', 'POST'] as const
}

export function getPostOrgsDescribeOrganizationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orgs.describeOrganizationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orgs.describeOrganizationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[0]
      options?: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsDescribeOrganizationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs.describeOrganizationConfiguration.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostOrgsDescribeOrganizationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orgs.describeOrganizationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.orgs.describeOrganizationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[0]
            options?: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[1]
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
    const mutationDefaults = getPostOrgsDescribeOrganizationConfigurationMutationOptions<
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

export function getPostOrgsDisableAdminAccountMutationKey() {
  return ['orgs', '/orgs/disableAdminAccount', 'POST'] as const
}

export function getPostOrgsDisableAdminAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.disableAdminAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orgs.disableAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.orgs.disableAdminAccount.post>[0]
      options?: Parameters<typeof client.orgs.disableAdminAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsDisableAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs.disableAdminAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrgsDisableAdminAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.disableAdminAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.orgs.disableAdminAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.orgs.disableAdminAccount.post>[0]
            options?: Parameters<typeof client.orgs.disableAdminAccount.post>[1]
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
    const mutationDefaults = getPostOrgsDisableAdminAccountMutationOptions<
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

export function getPostMembershipRemovalMutationKey() {
  return ['membership', '/membership/removal', 'POST'] as const
}

export function getPostMembershipRemovalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.membership.removal.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.membership.removal.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.membership.removal.post>[0]
      options?: Parameters<typeof client.membership.removal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembershipRemovalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.membership.removal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMembershipRemoval<
  TError = Exclude<Awaited<ReturnType<typeof client.membership.removal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.membership.removal.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.membership.removal.post>[0]
            options?: Parameters<typeof client.membership.removal.post>[1]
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
    const mutationDefaults = getPostMembershipRemovalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrgsEnableAdminAccountMutationKey() {
  return ['orgs', '/orgs/enableAdminAccount', 'POST'] as const
}

export function getPostOrgsEnableAdminAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.enableAdminAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orgs.enableAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.orgs.enableAdminAccount.post>[0]
      options?: Parameters<typeof client.orgs.enableAdminAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsEnableAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs.enableAdminAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrgsEnableAdminAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.enableAdminAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.orgs.enableAdminAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.orgs.enableAdminAccount.post>[0]
            options?: Parameters<typeof client.orgs.enableAdminAccount.post>[1]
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
    const mutationDefaults = getPostOrgsEnableAdminAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphMembersGetMutationKey() {
  return ['graph', '/graph/members/get', 'POST'] as const
}

export function getPostGraphMembersGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graph.members.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graph.members.get.post>[0]
      options?: Parameters<typeof client.graph.members.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphMembersGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.members.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphMembersGet<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.graph.members.get.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.graph.members.get.post>[0]
            options?: Parameters<typeof client.graph.members.get.post>[1]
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
    const mutationDefaults = getPostGraphMembersGetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphDatasourcesListMutationKey() {
  return ['graph', '/graph/datasources/list', 'POST'] as const
}

export function getPostGraphDatasourcesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.graph.datasources.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.graph.datasources.list.post>[0]
      options?: Parameters<typeof client.graph.datasources.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphDatasourcesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.datasources.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphDatasourcesList<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.graph.datasources.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.graph.datasources.list.post>[0]
            options?: Parameters<typeof client.graph.datasources.list.post>[1]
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
    const mutationDefaults = getPostGraphDatasourcesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphsListMutationKey() {
  return ['graphs', '/graphs/list', 'POST'] as const
}

export function getPostGraphsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graphs.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graphs.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graphs.list.post>[0]
      options?: Parameters<typeof client.graphs.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graphs.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphsList<
  TError = Exclude<Awaited<ReturnType<typeof client.graphs.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.graphs.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.graphs.list.post>[0]
            options?: Parameters<typeof client.graphs.list.post>[1]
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
    const mutationDefaults = getPostGraphsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInvitationsListMutationKey() {
  return ['invitations', '/invitations/list', 'POST'] as const
}

export function getPostInvitationsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.list.post>[0]
      options?: Parameters<typeof client.invitations.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInvitationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.invitations.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.invitations.list.post>[0]
            options?: Parameters<typeof client.invitations.list.post>[1]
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
    const mutationDefaults = getPostInvitationsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphMembersListMutationKey() {
  return ['graph', '/graph/members/list', 'POST'] as const
}

export function getPostGraphMembersListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graph.members.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.graph.members.list.post>[0]
      options?: Parameters<typeof client.graph.members.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphMembersListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.members.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphMembersList<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.graph.members.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.graph.members.list.post>[0]
            options?: Parameters<typeof client.graph.members.list.post>[1]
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
    const mutationDefaults = getPostGraphMembersListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrgsAdminAccountslistMutationKey() {
  return ['orgs', '/orgs/adminAccountslist', 'POST'] as const
}

export function getPostOrgsAdminAccountslistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.adminAccountslist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orgs.adminAccountslist.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.orgs.adminAccountslist.post>[0]
      options?: Parameters<typeof client.orgs.adminAccountslist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsAdminAccountslistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs.adminAccountslist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrgsAdminAccountslist<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.adminAccountslist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.orgs.adminAccountslist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.orgs.adminAccountslist.post>[0]
            options?: Parameters<typeof client.orgs.adminAccountslist.post>[1]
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
    const mutationDefaults = getPostOrgsAdminAccountslistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInvitationRemovalMutationKey() {
  return ['invitation', '/invitation/removal', 'POST'] as const
}

export function getPostInvitationRemovalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.removal.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitation.removal.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitation.removal.post>[0]
      options?: Parameters<typeof client.invitation.removal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationRemovalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitation.removal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInvitationRemoval<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.removal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.invitation.removal.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.invitation.removal.post>[0]
            options?: Parameters<typeof client.invitation.removal.post>[1]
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
    const mutationDefaults = getPostInvitationRemovalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGraphMemberMonitoringstateMutationKey() {
  return ['graph', '/graph/member/monitoringstate', 'POST'] as const
}

export function getPostGraphMemberMonitoringstateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.graph.member.monitoringstate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.graph.member.monitoringstate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.graph.member.monitoringstate.post>[0]
      options?: Parameters<typeof client.graph.member.monitoringstate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphMemberMonitoringstateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.member.monitoringstate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphMemberMonitoringstate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.graph.member.monitoringstate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.graph.member.monitoringstate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.graph.member.monitoringstate.post>[0]
            options?: Parameters<typeof client.graph.member.monitoringstate.post>[1]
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
    const mutationDefaults = getPostGraphMemberMonitoringstateMutationOptions<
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

export function getPostGraphDatasourcesUpdateMutationKey() {
  return ['graph', '/graph/datasources/update', 'POST'] as const
}

export function getPostGraphDatasourcesUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.graph.datasources.update.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.graph.datasources.update.post>[0]
      options?: Parameters<typeof client.graph.datasources.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphDatasourcesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graph.datasources.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGraphDatasourcesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.graph.datasources.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.graph.datasources.update.post>[0]
            options?: Parameters<typeof client.graph.datasources.update.post>[1]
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
    const mutationDefaults = getPostGraphDatasourcesUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOrgsUpdateOrganizationConfigurationMutationKey() {
  return ['orgs', '/orgs/updateOrganizationConfiguration', 'POST'] as const
}

export function getPostOrgsUpdateOrganizationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orgs.updateOrganizationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.orgs.updateOrganizationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[0]
      options?: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsUpdateOrganizationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs.updateOrganizationConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOrgsUpdateOrganizationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orgs.updateOrganizationConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.orgs.updateOrganizationConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[0]
            options?: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[1]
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
    const mutationDefaults = getPostOrgsUpdateOrganizationConfigurationMutationOptions<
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
