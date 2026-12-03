import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPutInvitationKey() {
  return ['invitation', '/invitation', 'PUT'] as const
}

export function usePutInvitation<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitation.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invitation.put>[0]
      options?: Parameters<typeof client.invitation.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invitation.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invitation.put>[0]
        options?: Parameters<typeof client.invitation.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invitation.put>[0]
            options?: Parameters<typeof client.invitation.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitation.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphDatasourcesGetKey() {
  return ['graph', '/graph/datasources/get', 'POST'] as const
}

export function usePostGraphDatasourcesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graph.datasources.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.datasources.get.post>[0]
      options?: Parameters<typeof client.graph.datasources.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphDatasourcesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.graph.datasources.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.datasources.get.post>[0]
        options?: Parameters<typeof client.graph.datasources.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.datasources.get.post>[0]
            options?: Parameters<typeof client.graph.datasources.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.datasources.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMembershipDatasourcesGetKey() {
  return ['membership', '/membership/datasources/get', 'POST'] as const
}

export function usePostMembershipDatasourcesGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.membership.datasources.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.membership.datasources.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.membership.datasources.get.post>[0]
      options?: Parameters<typeof client.membership.datasources.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembershipDatasourcesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.membership.datasources.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.membership.datasources.get.post>[0]
        options?: Parameters<typeof client.membership.datasources.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.membership.datasources.get.post>[0]
            options?: Parameters<typeof client.membership.datasources.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.membership.datasources.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphKey() {
  return ['graph', '/graph', 'POST'] as const
}

export function usePostGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graph.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.post>[0]
      options?: Parameters<typeof client.graph.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.graph.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.post>[0]
        options?: Parameters<typeof client.graph.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.post>[0]
            options?: Parameters<typeof client.graph.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphMembersKey() {
  return ['graph', '/graph/members', 'POST'] as const
}

export function usePostGraphMembers<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graph.members.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.members.post>[0]
      options?: Parameters<typeof client.graph.members.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.graph.members.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.members.post>[0]
        options?: Parameters<typeof client.graph.members.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.members.post>[0]
            options?: Parameters<typeof client.graph.members.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphRemovalKey() {
  return ['graph', '/graph/removal', 'POST'] as const
}

export function usePostGraphRemoval<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.removal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graph.removal.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.removal.post>[0]
      options?: Parameters<typeof client.graph.removal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphRemovalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.graph.removal.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.removal.post>[0]
        options?: Parameters<typeof client.graph.removal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.removal.post>[0]
            options?: Parameters<typeof client.graph.removal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.removal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphMembersRemovalKey() {
  return ['graph', '/graph/members/removal', 'POST'] as const
}

export function usePostGraphMembersRemoval<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.removal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graph.members.removal.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.members.removal.post>[0]
      options?: Parameters<typeof client.graph.members.removal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphMembersRemovalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.graph.members.removal.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.members.removal.post>[0]
        options?: Parameters<typeof client.graph.members.removal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.members.removal.post>[0]
            options?: Parameters<typeof client.graph.members.removal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.members.removal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgsDescribeOrganizationConfigurationKey() {
  return ['orgs', '/orgs/describeOrganizationConfiguration', 'POST'] as const
}

export function usePostOrgsDescribeOrganizationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orgs.describeOrganizationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orgs.describeOrganizationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[0]
      options?: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsDescribeOrganizationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orgs.describeOrganizationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[0]
        options?: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[0]
            options?: Parameters<typeof client.orgs.describeOrganizationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs.describeOrganizationConfiguration.post(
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

export function getPostOrgsDisableAdminAccountKey() {
  return ['orgs', '/orgs/disableAdminAccount', 'POST'] as const
}

export function usePostOrgsDisableAdminAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.disableAdminAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orgs.disableAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.orgs.disableAdminAccount.post>[0]
      options?: Parameters<typeof client.orgs.disableAdminAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsDisableAdminAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orgs.disableAdminAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.orgs.disableAdminAccount.post>[0]
        options?: Parameters<typeof client.orgs.disableAdminAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.orgs.disableAdminAccount.post>[0]
            options?: Parameters<typeof client.orgs.disableAdminAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs.disableAdminAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMembershipRemovalKey() {
  return ['membership', '/membership/removal', 'POST'] as const
}

export function usePostMembershipRemoval<
  TError = Exclude<Awaited<ReturnType<typeof client.membership.removal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.membership.removal.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.membership.removal.post>[0]
      options?: Parameters<typeof client.membership.removal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMembershipRemovalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.membership.removal.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.membership.removal.post>[0]
        options?: Parameters<typeof client.membership.removal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.membership.removal.post>[0]
            options?: Parameters<typeof client.membership.removal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.membership.removal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgsEnableAdminAccountKey() {
  return ['orgs', '/orgs/enableAdminAccount', 'POST'] as const
}

export function usePostOrgsEnableAdminAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.enableAdminAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orgs.enableAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orgs.enableAdminAccount.post>[0]
      options?: Parameters<typeof client.orgs.enableAdminAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsEnableAdminAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orgs.enableAdminAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orgs.enableAdminAccount.post>[0]
        options?: Parameters<typeof client.orgs.enableAdminAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orgs.enableAdminAccount.post>[0]
            options?: Parameters<typeof client.orgs.enableAdminAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs.enableAdminAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphMembersGetKey() {
  return ['graph', '/graph/members/get', 'POST'] as const
}

export function usePostGraphMembersGet<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graph.members.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.members.get.post>[0]
      options?: Parameters<typeof client.graph.members.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphMembersGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.graph.members.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.members.get.post>[0]
        options?: Parameters<typeof client.graph.members.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.members.get.post>[0]
            options?: Parameters<typeof client.graph.members.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.members.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphDatasourcesListKey() {
  return ['graph', '/graph/datasources/list', 'POST'] as const
}

export function usePostGraphDatasourcesList<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.graph.datasources.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.datasources.list.post>[0]
      options?: Parameters<typeof client.graph.datasources.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphDatasourcesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.graph.datasources.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.datasources.list.post>[0]
        options?: Parameters<typeof client.graph.datasources.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.datasources.list.post>[0]
            options?: Parameters<typeof client.graph.datasources.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.datasources.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphsListKey() {
  return ['graphs', '/graphs/list', 'POST'] as const
}

export function usePostGraphsList<
  TError = Exclude<Awaited<ReturnType<typeof client.graphs.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graphs.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graphs.list.post>[0]
      options?: Parameters<typeof client.graphs.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.graphs.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graphs.list.post>[0]
        options?: Parameters<typeof client.graphs.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graphs.list.post>[0]
            options?: Parameters<typeof client.graphs.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graphs.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitationsListKey() {
  return ['invitations', '/invitations/list', 'POST'] as const
}

export function usePostInvitationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitations.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invitations.list.post>[0]
      options?: Parameters<typeof client.invitations.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invitations.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invitations.list.post>[0]
        options?: Parameters<typeof client.invitations.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invitations.list.post>[0]
            options?: Parameters<typeof client.invitations.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitations.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphMembersListKey() {
  return ['graph', '/graph/members/list', 'POST'] as const
}

export function usePostGraphMembersList<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.members.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.graph.members.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.members.list.post>[0]
      options?: Parameters<typeof client.graph.members.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphMembersListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.graph.members.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.members.list.post>[0]
        options?: Parameters<typeof client.graph.members.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.members.list.post>[0]
            options?: Parameters<typeof client.graph.members.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.members.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgsAdminAccountslistKey() {
  return ['orgs', '/orgs/adminAccountslist', 'POST'] as const
}

export function usePostOrgsAdminAccountslist<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.adminAccountslist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orgs.adminAccountslist.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orgs.adminAccountslist.post>[0]
      options?: Parameters<typeof client.orgs.adminAccountslist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsAdminAccountslistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orgs.adminAccountslist.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orgs.adminAccountslist.post>[0]
        options?: Parameters<typeof client.orgs.adminAccountslist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orgs.adminAccountslist.post>[0]
            options?: Parameters<typeof client.orgs.adminAccountslist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs.adminAccountslist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitationRemovalKey() {
  return ['invitation', '/invitation/removal', 'POST'] as const
}

export function usePostInvitationRemoval<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.removal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitation.removal.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invitation.removal.post>[0]
      options?: Parameters<typeof client.invitation.removal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitationRemovalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invitation.removal.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invitation.removal.post>[0]
        options?: Parameters<typeof client.invitation.removal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invitation.removal.post>[0]
            options?: Parameters<typeof client.invitation.removal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitation.removal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGraphMemberMonitoringstateKey() {
  return ['graph', '/graph/member/monitoringstate', 'POST'] as const
}

export function usePostGraphMemberMonitoringstate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.graph.member.monitoringstate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.graph.member.monitoringstate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.member.monitoringstate.post>[0]
      options?: Parameters<typeof client.graph.member.monitoringstate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphMemberMonitoringstateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.graph.member.monitoringstate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.member.monitoringstate.post>[0]
        options?: Parameters<typeof client.graph.member.monitoringstate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.member.monitoringstate.post>[0]
            options?: Parameters<typeof client.graph.member.monitoringstate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.member.monitoringstate.post(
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

export function getPostGraphDatasourcesUpdateKey() {
  return ['graph', '/graph/datasources/update', 'POST'] as const
}

export function usePostGraphDatasourcesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.graph.datasources.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.graph.datasources.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.graph.datasources.update.post>[0]
      options?: Parameters<typeof client.graph.datasources.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGraphDatasourcesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.graph.datasources.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.graph.datasources.update.post>[0]
        options?: Parameters<typeof client.graph.datasources.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.graph.datasources.update.post>[0]
            options?: Parameters<typeof client.graph.datasources.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.graph.datasources.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrgsUpdateOrganizationConfigurationKey() {
  return ['orgs', '/orgs/updateOrganizationConfiguration', 'POST'] as const
}

export function usePostOrgsUpdateOrganizationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.orgs.updateOrganizationConfiguration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.orgs.updateOrganizationConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[0]
      options?: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrgsUpdateOrganizationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.orgs.updateOrganizationConfiguration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[0]
        options?: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[0]
            options?: Parameters<typeof client.orgs.updateOrganizationConfiguration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orgs.updateOrganizationConfiguration.post(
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
