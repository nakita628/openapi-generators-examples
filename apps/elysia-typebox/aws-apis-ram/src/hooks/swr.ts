import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAcceptresourceshareinvitationKey() {
  return ['acceptresourceshareinvitation'] as const
}

export function getAssociateresourceshareKey() {
  return ['associateresourceshare'] as const
}

export function getAssociateresourcesharepermissionKey() {
  return ['associateresourcesharepermission'] as const
}

export function getCreatepermissionKey() {
  return ['createpermission'] as const
}

export function getCreatepermissionversionKey() {
  return ['createpermissionversion'] as const
}

export function getCreateresourceshareKey() {
  return ['createresourceshare'] as const
}

export function getDeletepermissionPermissionArnKey() {
  return ['deletepermission#permissionArn'] as const
}

export function getDeletepermissionversionPermissionArnPermissionVersionKey() {
  return ['deletepermissionversion#permissionArn&permissionVersion'] as const
}

export function getDeleteresourceshareResourceShareArnKey() {
  return ['deleteresourceshare#resourceShareArn'] as const
}

export function getDisassociateresourceshareKey() {
  return ['disassociateresourceshare'] as const
}

export function getDisassociateresourcesharepermissionKey() {
  return ['disassociateresourcesharepermission'] as const
}

export function getEnablesharingwithawsorganizationKey() {
  return ['enablesharingwithawsorganization'] as const
}

export function getGetpermissionKey() {
  return ['getpermission'] as const
}

export function getGetresourcepoliciesKey() {
  return ['getresourcepolicies'] as const
}

export function getGetresourceshareassociationsKey() {
  return ['getresourceshareassociations'] as const
}

export function getGetresourceshareinvitationsKey() {
  return ['getresourceshareinvitations'] as const
}

export function getGetresourcesharesKey() {
  return ['getresourceshares'] as const
}

export function getListpendinginvitationresourcesKey() {
  return ['listpendinginvitationresources'] as const
}

export function getListpermissionassociationsKey() {
  return ['listpermissionassociations'] as const
}

export function getListpermissionsKey() {
  return ['listpermissions'] as const
}

export function getListpermissionversionsKey() {
  return ['listpermissionversions'] as const
}

export function getListprincipalsKey() {
  return ['listprincipals'] as const
}

export function getListreplacepermissionassociationsworkKey() {
  return ['listreplacepermissionassociationswork'] as const
}

export function getListresourcesKey() {
  return ['listresources'] as const
}

export function getListresourcesharepermissionsKey() {
  return ['listresourcesharepermissions'] as const
}

export function getListresourcetypesKey() {
  return ['listresourcetypes'] as const
}

export function getPromotepermissioncreatedfrompolicyKey() {
  return ['promotepermissioncreatedfrompolicy'] as const
}

export function getPromoteresourcesharecreatedfrompolicyResourceShareArnKey() {
  return ['promoteresourcesharecreatedfrompolicy#resourceShareArn'] as const
}

export function getRejectresourceshareinvitationKey() {
  return ['rejectresourceshareinvitation'] as const
}

export function getReplacepermissionassociationsKey() {
  return ['replacepermissionassociations'] as const
}

export function getSetdefaultpermissionversionKey() {
  return ['setdefaultpermissionversion'] as const
}

export function getTagresourceKey() {
  return ['tagresource'] as const
}

export function getUntagresourceKey() {
  return ['untagresource'] as const
}

export function getUpdateresourceshareKey() {
  return ['updateresourceshare'] as const
}

export function getPostAcceptresourceshareinvitationKey() {
  return ['acceptresourceshareinvitation', '/acceptresourceshareinvitation', 'POST'] as const
}

export function usePostAcceptresourceshareinvitation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.acceptresourceshareinvitation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.acceptresourceshareinvitation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.acceptresourceshareinvitation.post>[0]
      options?: Parameters<typeof client.acceptresourceshareinvitation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAcceptresourceshareinvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.acceptresourceshareinvitation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.acceptresourceshareinvitation.post>[0]
        options?: Parameters<typeof client.acceptresourceshareinvitation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.acceptresourceshareinvitation.post>[0]
            options?: Parameters<typeof client.acceptresourceshareinvitation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.acceptresourceshareinvitation.post(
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

export function getPostAssociateresourceshareKey() {
  return ['associateresourceshare', '/associateresourceshare', 'POST'] as const
}

export function usePostAssociateresourceshare<
  TError = Exclude<Awaited<ReturnType<typeof client.associateresourceshare.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.associateresourceshare.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.associateresourceshare.post>[0]
      options?: Parameters<typeof client.associateresourceshare.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssociateresourceshareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.associateresourceshare.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.associateresourceshare.post>[0]
        options?: Parameters<typeof client.associateresourceshare.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.associateresourceshare.post>[0]
            options?: Parameters<typeof client.associateresourceshare.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.associateresourceshare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssociateresourcesharepermissionKey() {
  return ['associateresourcesharepermission', '/associateresourcesharepermission', 'POST'] as const
}

export function usePostAssociateresourcesharepermission<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associateresourcesharepermission.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.associateresourcesharepermission.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.associateresourcesharepermission.post>[0]
      options?: Parameters<typeof client.associateresourcesharepermission.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssociateresourcesharepermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.associateresourcesharepermission.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.associateresourcesharepermission.post>[0]
        options?: Parameters<typeof client.associateresourcesharepermission.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.associateresourcesharepermission.post>[0]
            options?: Parameters<typeof client.associateresourcesharepermission.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.associateresourcesharepermission.post(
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

export function getPostCreatepermissionKey() {
  return ['createpermission', '/createpermission', 'POST'] as const
}

export function usePostCreatepermission<
  TError = Exclude<Awaited<ReturnType<typeof client.createpermission.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createpermission.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createpermission.post>[0]
      options?: Parameters<typeof client.createpermission.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreatepermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createpermission.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createpermission.post>[0]
        options?: Parameters<typeof client.createpermission.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createpermission.post>[0]
            options?: Parameters<typeof client.createpermission.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createpermission.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreatepermissionversionKey() {
  return ['createpermissionversion', '/createpermissionversion', 'POST'] as const
}

export function usePostCreatepermissionversion<
  TError = Exclude<Awaited<ReturnType<typeof client.createpermissionversion.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createpermissionversion.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createpermissionversion.post>[0]
      options?: Parameters<typeof client.createpermissionversion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreatepermissionversionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createpermissionversion.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createpermissionversion.post>[0]
        options?: Parameters<typeof client.createpermissionversion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createpermissionversion.post>[0]
            options?: Parameters<typeof client.createpermissionversion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createpermissionversion.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateresourceshareKey() {
  return ['createresourceshare', '/createresourceshare', 'POST'] as const
}

export function usePostCreateresourceshare<
  TError = Exclude<Awaited<ReturnType<typeof client.createresourceshare.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createresourceshare.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createresourceshare.post>[0]
      options?: Parameters<typeof client.createresourceshare.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateresourceshareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createresourceshare.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createresourceshare.post>[0]
        options?: Parameters<typeof client.createresourceshare.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createresourceshare.post>[0]
            options?: Parameters<typeof client.createresourceshare.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createresourceshare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeletepermissionPermissionArnKey() {
  return ['deletepermission#permissionArn', '/deletepermission#permissionArn', 'DELETE'] as const
}

export function useDeleteDeletepermissionPermissionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deletepermission#permissionArn']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['deletepermission#permissionArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[0]
      options: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeletepermissionPermissionArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['deletepermission#permissionArn']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[0]
        options: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[0]
            options: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['deletepermission#permissionArn'].delete(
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

export function getDeleteDeletepermissionversionPermissionArnPermissionVersionKey() {
  return [
    'deletepermissionversion#permissionArn&permissionVersion',
    '/deletepermissionversion#permissionArn&permissionVersion',
    'DELETE',
  ] as const
}

export function useDeleteDeletepermissionversionPermissionArnPermissionVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
      >[0]
      options: Parameters<
        (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeletepermissionversionPermissionArnPermissionVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
        >[0]
        options: Parameters<
          (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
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
            body?: Parameters<
              (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
            >[0]
            options: Parameters<
              (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'deletepermissionversion#permissionArn&permissionVersion'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeleteresourceshareResourceShareArnKey() {
  return [
    'deleteresourceshare#resourceShareArn',
    '/deleteresourceshare#resourceShareArn',
    'DELETE',
  ] as const
}

export function useDeleteDeleteresourceshareResourceShareArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>[0]
      options: Parameters<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeleteresourceshareResourceShareArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>[0]
        options: Parameters<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>[0]
            options: Parameters<
              (typeof client)['deleteresourceshare#resourceShareArn']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['deleteresourceshare#resourceShareArn'].delete(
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

export function getPostDisassociateresourceshareKey() {
  return ['disassociateresourceshare', '/disassociateresourceshare', 'POST'] as const
}

export function usePostDisassociateresourceshare<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateresourceshare.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.disassociateresourceshare.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.disassociateresourceshare.post>[0]
      options?: Parameters<typeof client.disassociateresourceshare.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisassociateresourceshareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.disassociateresourceshare.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.disassociateresourceshare.post>[0]
        options?: Parameters<typeof client.disassociateresourceshare.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.disassociateresourceshare.post>[0]
            options?: Parameters<typeof client.disassociateresourceshare.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.disassociateresourceshare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDisassociateresourcesharepermissionKey() {
  return [
    'disassociateresourcesharepermission',
    '/disassociateresourcesharepermission',
    'POST',
  ] as const
}

export function usePostDisassociateresourcesharepermission<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateresourcesharepermission.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.disassociateresourcesharepermission.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.disassociateresourcesharepermission.post>[0]
      options?: Parameters<typeof client.disassociateresourcesharepermission.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisassociateresourcesharepermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.disassociateresourcesharepermission.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.disassociateresourcesharepermission.post>[0]
        options?: Parameters<typeof client.disassociateresourcesharepermission.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.disassociateresourcesharepermission.post>[0]
            options?: Parameters<typeof client.disassociateresourcesharepermission.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.disassociateresourcesharepermission.post(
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

export function getPostEnablesharingwithawsorganizationKey() {
  return ['enablesharingwithawsorganization', '/enablesharingwithawsorganization', 'POST'] as const
}

export function usePostEnablesharingwithawsorganization<
  TError = Exclude<
    Awaited<ReturnType<typeof client.enablesharingwithawsorganization.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.enablesharingwithawsorganization.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.enablesharingwithawsorganization.post>[0]
      options?: Parameters<typeof client.enablesharingwithawsorganization.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnablesharingwithawsorganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.enablesharingwithawsorganization.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.enablesharingwithawsorganization.post>[0]
        options?: Parameters<typeof client.enablesharingwithawsorganization.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.enablesharingwithawsorganization.post>[0]
            options?: Parameters<typeof client.enablesharingwithawsorganization.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.enablesharingwithawsorganization.post(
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

export function getPostGetpermissionKey() {
  return ['getpermission', '/getpermission', 'POST'] as const
}

export function usePostGetpermission<
  TError = Exclude<Awaited<ReturnType<typeof client.getpermission.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getpermission.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getpermission.post>[0]
      options?: Parameters<typeof client.getpermission.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetpermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getpermission.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getpermission.post>[0]
        options?: Parameters<typeof client.getpermission.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getpermission.post>[0]
            options?: Parameters<typeof client.getpermission.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getpermission.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetresourcepoliciesKey() {
  return ['getresourcepolicies', '/getresourcepolicies', 'POST'] as const
}

export function usePostGetresourcepolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.getresourcepolicies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getresourcepolicies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getresourcepolicies.post>[0]
      options?: Parameters<typeof client.getresourcepolicies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetresourcepoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getresourcepolicies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getresourcepolicies.post>[0]
        options?: Parameters<typeof client.getresourcepolicies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getresourcepolicies.post>[0]
            options?: Parameters<typeof client.getresourcepolicies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getresourcepolicies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetresourceshareassociationsKey() {
  return ['getresourceshareassociations', '/getresourceshareassociations', 'POST'] as const
}

export function usePostGetresourceshareassociations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getresourceshareassociations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getresourceshareassociations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getresourceshareassociations.post>[0]
      options?: Parameters<typeof client.getresourceshareassociations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetresourceshareassociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getresourceshareassociations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getresourceshareassociations.post>[0]
        options?: Parameters<typeof client.getresourceshareassociations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getresourceshareassociations.post>[0]
            options?: Parameters<typeof client.getresourceshareassociations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getresourceshareassociations.post(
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

export function getPostGetresourceshareinvitationsKey() {
  return ['getresourceshareinvitations', '/getresourceshareinvitations', 'POST'] as const
}

export function usePostGetresourceshareinvitations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getresourceshareinvitations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getresourceshareinvitations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getresourceshareinvitations.post>[0]
      options?: Parameters<typeof client.getresourceshareinvitations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetresourceshareinvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getresourceshareinvitations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getresourceshareinvitations.post>[0]
        options?: Parameters<typeof client.getresourceshareinvitations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getresourceshareinvitations.post>[0]
            options?: Parameters<typeof client.getresourceshareinvitations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getresourceshareinvitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetresourcesharesKey() {
  return ['getresourceshares', '/getresourceshares', 'POST'] as const
}

export function usePostGetresourceshares<
  TError = Exclude<Awaited<ReturnType<typeof client.getresourceshares.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getresourceshares.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getresourceshares.post>[0]
      options?: Parameters<typeof client.getresourceshares.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetresourcesharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getresourceshares.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getresourceshares.post>[0]
        options?: Parameters<typeof client.getresourceshares.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getresourceshares.post>[0]
            options?: Parameters<typeof client.getresourceshares.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getresourceshares.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListpendinginvitationresourcesKey() {
  return ['listpendinginvitationresources', '/listpendinginvitationresources', 'POST'] as const
}

export function usePostListpendinginvitationresources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listpendinginvitationresources.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listpendinginvitationresources.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listpendinginvitationresources.post>[0]
      options?: Parameters<typeof client.listpendinginvitationresources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListpendinginvitationresourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listpendinginvitationresources.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listpendinginvitationresources.post>[0]
        options?: Parameters<typeof client.listpendinginvitationresources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listpendinginvitationresources.post>[0]
            options?: Parameters<typeof client.listpendinginvitationresources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listpendinginvitationresources.post(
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

export function getPostListpermissionassociationsKey() {
  return ['listpermissionassociations', '/listpermissionassociations', 'POST'] as const
}

export function usePostListpermissionassociations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listpermissionassociations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listpermissionassociations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listpermissionassociations.post>[0]
      options?: Parameters<typeof client.listpermissionassociations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListpermissionassociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listpermissionassociations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listpermissionassociations.post>[0]
        options?: Parameters<typeof client.listpermissionassociations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listpermissionassociations.post>[0]
            options?: Parameters<typeof client.listpermissionassociations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listpermissionassociations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListpermissionversionsKey() {
  return ['listpermissionversions', '/listpermissionversions', 'POST'] as const
}

export function usePostListpermissionversions<
  TError = Exclude<Awaited<ReturnType<typeof client.listpermissionversions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listpermissionversions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listpermissionversions.post>[0]
      options?: Parameters<typeof client.listpermissionversions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListpermissionversionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listpermissionversions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listpermissionversions.post>[0]
        options?: Parameters<typeof client.listpermissionversions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listpermissionversions.post>[0]
            options?: Parameters<typeof client.listpermissionversions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listpermissionversions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListpermissionsKey() {
  return ['listpermissions', '/listpermissions', 'POST'] as const
}

export function usePostListpermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.listpermissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listpermissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listpermissions.post>[0]
      options?: Parameters<typeof client.listpermissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListpermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listpermissions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listpermissions.post>[0]
        options?: Parameters<typeof client.listpermissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listpermissions.post>[0]
            options?: Parameters<typeof client.listpermissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listpermissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListprincipalsKey() {
  return ['listprincipals', '/listprincipals', 'POST'] as const
}

export function usePostListprincipals<
  TError = Exclude<Awaited<ReturnType<typeof client.listprincipals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listprincipals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listprincipals.post>[0]
      options?: Parameters<typeof client.listprincipals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListprincipalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listprincipals.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listprincipals.post>[0]
        options?: Parameters<typeof client.listprincipals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listprincipals.post>[0]
            options?: Parameters<typeof client.listprincipals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listprincipals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListreplacepermissionassociationsworkKey() {
  return [
    'listreplacepermissionassociationswork',
    '/listreplacepermissionassociationswork',
    'POST',
  ] as const
}

export function usePostListreplacepermissionassociationswork<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listreplacepermissionassociationswork.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listreplacepermissionassociationswork.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listreplacepermissionassociationswork.post>[0]
      options?: Parameters<typeof client.listreplacepermissionassociationswork.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListreplacepermissionassociationsworkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listreplacepermissionassociationswork.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listreplacepermissionassociationswork.post>[0]
        options?: Parameters<typeof client.listreplacepermissionassociationswork.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listreplacepermissionassociationswork.post>[0]
            options?: Parameters<typeof client.listreplacepermissionassociationswork.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listreplacepermissionassociationswork.post(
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

export function getPostListresourcesharepermissionsKey() {
  return ['listresourcesharepermissions', '/listresourcesharepermissions', 'POST'] as const
}

export function usePostListresourcesharepermissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listresourcesharepermissions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listresourcesharepermissions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listresourcesharepermissions.post>[0]
      options?: Parameters<typeof client.listresourcesharepermissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListresourcesharepermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listresourcesharepermissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listresourcesharepermissions.post>[0]
        options?: Parameters<typeof client.listresourcesharepermissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listresourcesharepermissions.post>[0]
            options?: Parameters<typeof client.listresourcesharepermissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listresourcesharepermissions.post(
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

export function getPostListresourcetypesKey() {
  return ['listresourcetypes', '/listresourcetypes', 'POST'] as const
}

export function usePostListresourcetypes<
  TError = Exclude<Awaited<ReturnType<typeof client.listresourcetypes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listresourcetypes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listresourcetypes.post>[0]
      options?: Parameters<typeof client.listresourcetypes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListresourcetypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listresourcetypes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listresourcetypes.post>[0]
        options?: Parameters<typeof client.listresourcetypes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listresourcetypes.post>[0]
            options?: Parameters<typeof client.listresourcetypes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listresourcetypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListresourcesKey() {
  return ['listresources', '/listresources', 'POST'] as const
}

export function usePostListresources<
  TError = Exclude<Awaited<ReturnType<typeof client.listresources.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listresources.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listresources.post>[0]
      options?: Parameters<typeof client.listresources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListresourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listresources.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listresources.post>[0]
        options?: Parameters<typeof client.listresources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listresources.post>[0]
            options?: Parameters<typeof client.listresources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listresources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPromotepermissioncreatedfrompolicyKey() {
  return [
    'promotepermissioncreatedfrompolicy',
    '/promotepermissioncreatedfrompolicy',
    'POST',
  ] as const
}

export function usePostPromotepermissioncreatedfrompolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.promotepermissioncreatedfrompolicy.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.promotepermissioncreatedfrompolicy.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[0]
      options?: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPromotepermissioncreatedfrompolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.promotepermissioncreatedfrompolicy.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[0]
        options?: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[0]
            options?: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.promotepermissioncreatedfrompolicy.post(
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

export function getPostPromoteresourcesharecreatedfrompolicyResourceShareArnKey() {
  return [
    'promoteresourcesharecreatedfrompolicy#resourceShareArn',
    '/promoteresourcesharecreatedfrompolicy#resourceShareArn',
    'POST',
  ] as const
}

export function usePostPromoteresourcesharecreatedfrompolicyResourceShareArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
      >[0]
      options: Parameters<
        (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPromoteresourcesharecreatedfrompolicyResourceShareArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
        >[0]
        options: Parameters<
          (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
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
            body?: Parameters<
              (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
            >[0]
            options: Parameters<
              (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'promoteresourcesharecreatedfrompolicy#resourceShareArn'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRejectresourceshareinvitationKey() {
  return ['rejectresourceshareinvitation', '/rejectresourceshareinvitation', 'POST'] as const
}

export function usePostRejectresourceshareinvitation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rejectresourceshareinvitation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.rejectresourceshareinvitation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rejectresourceshareinvitation.post>[0]
      options?: Parameters<typeof client.rejectresourceshareinvitation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRejectresourceshareinvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.rejectresourceshareinvitation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rejectresourceshareinvitation.post>[0]
        options?: Parameters<typeof client.rejectresourceshareinvitation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rejectresourceshareinvitation.post>[0]
            options?: Parameters<typeof client.rejectresourceshareinvitation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rejectresourceshareinvitation.post(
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

export function getPostReplacepermissionassociationsKey() {
  return ['replacepermissionassociations', '/replacepermissionassociations', 'POST'] as const
}

export function usePostReplacepermissionassociations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.replacepermissionassociations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.replacepermissionassociations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.replacepermissionassociations.post>[0]
      options?: Parameters<typeof client.replacepermissionassociations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReplacepermissionassociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.replacepermissionassociations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.replacepermissionassociations.post>[0]
        options?: Parameters<typeof client.replacepermissionassociations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.replacepermissionassociations.post>[0]
            options?: Parameters<typeof client.replacepermissionassociations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.replacepermissionassociations.post(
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

export function getPostSetdefaultpermissionversionKey() {
  return ['setdefaultpermissionversion', '/setdefaultpermissionversion', 'POST'] as const
}

export function usePostSetdefaultpermissionversion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setdefaultpermissionversion.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setdefaultpermissionversion.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setdefaultpermissionversion.post>[0]
      options?: Parameters<typeof client.setdefaultpermissionversion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetdefaultpermissionversionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setdefaultpermissionversion.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setdefaultpermissionversion.post>[0]
        options?: Parameters<typeof client.setdefaultpermissionversion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setdefaultpermissionversion.post>[0]
            options?: Parameters<typeof client.setdefaultpermissionversion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setdefaultpermissionversion.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagresourceKey() {
  return ['tagresource', '/tagresource', 'POST'] as const
}

export function usePostTagresource<
  TError = Exclude<Awaited<ReturnType<typeof client.tagresource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tagresource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tagresource.post>[0]
      options?: Parameters<typeof client.tagresource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagresourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tagresource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tagresource.post>[0]
        options?: Parameters<typeof client.tagresource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tagresource.post>[0]
            options?: Parameters<typeof client.tagresource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tagresource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUntagresourceKey() {
  return ['untagresource', '/untagresource', 'POST'] as const
}

export function usePostUntagresource<
  TError = Exclude<Awaited<ReturnType<typeof client.untagresource.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.untagresource.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.untagresource.post>[0]
      options?: Parameters<typeof client.untagresource.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUntagresourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.untagresource.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.untagresource.post>[0]
        options?: Parameters<typeof client.untagresource.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.untagresource.post>[0]
            options?: Parameters<typeof client.untagresource.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.untagresource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateresourceshareKey() {
  return ['updateresourceshare', '/updateresourceshare', 'POST'] as const
}

export function usePostUpdateresourceshare<
  TError = Exclude<Awaited<ReturnType<typeof client.updateresourceshare.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateresourceshare.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateresourceshare.post>[0]
      options?: Parameters<typeof client.updateresourceshare.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateresourceshareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateresourceshare.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateresourceshare.post>[0]
        options?: Parameters<typeof client.updateresourceshare.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateresourceshare.post>[0]
            options?: Parameters<typeof client.updateresourceshare.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateresourceshare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
