import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostAcceptresourceshareinvitationMutationKey() {
  return ['acceptresourceshareinvitation', '/acceptresourceshareinvitation', 'POST'] as const
}

export function getPostAcceptresourceshareinvitationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.acceptresourceshareinvitation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.acceptresourceshareinvitation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.acceptresourceshareinvitation.post>[0]
      options?: Parameters<typeof client.acceptresourceshareinvitation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAcceptresourceshareinvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acceptresourceshareinvitation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAcceptresourceshareinvitation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.acceptresourceshareinvitation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.acceptresourceshareinvitation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.acceptresourceshareinvitation.post>[0]
            options?: Parameters<typeof client.acceptresourceshareinvitation.post>[1]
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
    const mutationDefaults = getPostAcceptresourceshareinvitationMutationOptions<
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

export function getPostAssociateresourceshareMutationKey() {
  return ['associateresourceshare', '/associateresourceshare', 'POST'] as const
}

export function getPostAssociateresourceshareMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.associateresourceshare.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.associateresourceshare.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.associateresourceshare.post>[0]
      options?: Parameters<typeof client.associateresourceshare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociateresourceshareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associateresourceshare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssociateresourceshare<
  TError = Exclude<Awaited<ReturnType<typeof client.associateresourceshare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.associateresourceshare.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.associateresourceshare.post>[0]
            options?: Parameters<typeof client.associateresourceshare.post>[1]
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
    const mutationDefaults = getPostAssociateresourceshareMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssociateresourcesharepermissionMutationKey() {
  return ['associateresourcesharepermission', '/associateresourcesharepermission', 'POST'] as const
}

export function getPostAssociateresourcesharepermissionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associateresourcesharepermission.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.associateresourcesharepermission.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.associateresourcesharepermission.post>[0]
      options?: Parameters<typeof client.associateresourcesharepermission.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociateresourcesharepermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associateresourcesharepermission.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssociateresourcesharepermission<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associateresourcesharepermission.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.associateresourcesharepermission.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.associateresourcesharepermission.post>[0]
            options?: Parameters<typeof client.associateresourcesharepermission.post>[1]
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
    const mutationDefaults = getPostAssociateresourcesharepermissionMutationOptions<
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

export function getPostCreatepermissionMutationKey() {
  return ['createpermission', '/createpermission', 'POST'] as const
}

export function getPostCreatepermissionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createpermission.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createpermission.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createpermission.post>[0]
      options?: Parameters<typeof client.createpermission.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreatepermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createpermission.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreatepermission<
  TError = Exclude<Awaited<ReturnType<typeof client.createpermission.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createpermission.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createpermission.post>[0]
            options?: Parameters<typeof client.createpermission.post>[1]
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
    const mutationDefaults = getPostCreatepermissionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreatepermissionversionMutationKey() {
  return ['createpermissionversion', '/createpermissionversion', 'POST'] as const
}

export function getPostCreatepermissionversionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createpermissionversion.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createpermissionversion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createpermissionversion.post>[0]
      options?: Parameters<typeof client.createpermissionversion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreatepermissionversionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createpermissionversion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreatepermissionversion<
  TError = Exclude<Awaited<ReturnType<typeof client.createpermissionversion.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createpermissionversion.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createpermissionversion.post>[0]
            options?: Parameters<typeof client.createpermissionversion.post>[1]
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
    const mutationDefaults = getPostCreatepermissionversionMutationOptions<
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

export function getPostCreateresourceshareMutationKey() {
  return ['createresourceshare', '/createresourceshare', 'POST'] as const
}

export function getPostCreateresourceshareMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createresourceshare.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createresourceshare.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createresourceshare.post>[0]
      options?: Parameters<typeof client.createresourceshare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateresourceshareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createresourceshare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateresourceshare<
  TError = Exclude<Awaited<ReturnType<typeof client.createresourceshare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createresourceshare.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createresourceshare.post>[0]
            options?: Parameters<typeof client.createresourceshare.post>[1]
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
    const mutationDefaults = getPostCreateresourceshareMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteDeletepermissionPermissionArnMutationKey() {
  return ['deletepermission#permissionArn', '/deletepermission#permissionArn', 'DELETE'] as const
}

export function getDeleteDeletepermissionPermissionArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deletepermission#permissionArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['deletepermission#permissionArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[0]
      options: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeletepermissionPermissionArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['deletepermission#permissionArn'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDeletepermissionPermissionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deletepermission#permissionArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['deletepermission#permissionArn']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[0]
            options: Parameters<(typeof client)['deletepermission#permissionArn']['delete']>[1]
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
    const mutationDefaults = getDeleteDeletepermissionPermissionArnMutationOptions<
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

export function getDeleteDeletepermissionversionPermissionArnPermissionVersionMutationKey() {
  return [
    'deletepermissionversion#permissionArn&permissionVersion',
    '/deletepermissionversion#permissionArn&permissionVersion',
    'DELETE',
  ] as const
}

export function getDeleteDeletepermissionversionPermissionArnPermissionVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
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
          (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
      >[0]
      options: Parameters<
        (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeletepermissionversionPermissionArnPermissionVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'deletepermissionversion#permissionArn&permissionVersion'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDeletepermissionversionPermissionArnPermissionVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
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
                (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
            >[0]
            options: Parameters<
              (typeof client)['deletepermissionversion#permissionArn&permissionVersion']['delete']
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
      getDeleteDeletepermissionversionPermissionArnPermissionVersionMutationOptions<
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

export function getDeleteDeleteresourceshareResourceShareArnMutationKey() {
  return [
    'deleteresourceshare#resourceShareArn',
    '/deleteresourceshare#resourceShareArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteresourceshareResourceShareArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>[0]
      options: Parameters<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteresourceshareResourceShareArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['deleteresourceshare#resourceShareArn'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDeleteresourceshareResourceShareArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['deleteresourceshare#resourceShareArn']['delete']>[0]
            options: Parameters<
              (typeof client)['deleteresourceshare#resourceShareArn']['delete']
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
    const mutationDefaults = getDeleteDeleteresourceshareResourceShareArnMutationOptions<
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

export function getPostDisassociateresourceshareMutationKey() {
  return ['disassociateresourceshare', '/disassociateresourceshare', 'POST'] as const
}

export function getPostDisassociateresourceshareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateresourceshare.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.disassociateresourceshare.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.disassociateresourceshare.post>[0]
      options?: Parameters<typeof client.disassociateresourceshare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisassociateresourceshareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disassociateresourceshare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDisassociateresourceshare<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateresourceshare.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.disassociateresourceshare.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.disassociateresourceshare.post>[0]
            options?: Parameters<typeof client.disassociateresourceshare.post>[1]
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
    const mutationDefaults = getPostDisassociateresourceshareMutationOptions<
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

export function getPostDisassociateresourcesharepermissionMutationKey() {
  return [
    'disassociateresourcesharepermission',
    '/disassociateresourcesharepermission',
    'POST',
  ] as const
}

export function getPostDisassociateresourcesharepermissionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateresourcesharepermission.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.disassociateresourcesharepermission.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.disassociateresourcesharepermission.post>[0]
      options?: Parameters<typeof client.disassociateresourcesharepermission.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisassociateresourcesharepermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disassociateresourcesharepermission.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDisassociateresourcesharepermission<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateresourcesharepermission.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.disassociateresourcesharepermission.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.disassociateresourcesharepermission.post>[0]
            options?: Parameters<typeof client.disassociateresourcesharepermission.post>[1]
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
    const mutationDefaults = getPostDisassociateresourcesharepermissionMutationOptions<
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

export function getPostEnablesharingwithawsorganizationMutationKey() {
  return ['enablesharingwithawsorganization', '/enablesharingwithawsorganization', 'POST'] as const
}

export function getPostEnablesharingwithawsorganizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.enablesharingwithawsorganization.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.enablesharingwithawsorganization.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.enablesharingwithawsorganization.post>[0]
      options?: Parameters<typeof client.enablesharingwithawsorganization.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnablesharingwithawsorganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.enablesharingwithawsorganization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEnablesharingwithawsorganization<
  TError = Exclude<
    Awaited<ReturnType<typeof client.enablesharingwithawsorganization.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.enablesharingwithawsorganization.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.enablesharingwithawsorganization.post>[0]
            options?: Parameters<typeof client.enablesharingwithawsorganization.post>[1]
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
    const mutationDefaults = getPostEnablesharingwithawsorganizationMutationOptions<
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

export function getPostGetpermissionMutationKey() {
  return ['getpermission', '/getpermission', 'POST'] as const
}

export function getPostGetpermissionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getpermission.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getpermission.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getpermission.post>[0]
      options?: Parameters<typeof client.getpermission.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetpermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getpermission.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetpermission<
  TError = Exclude<Awaited<ReturnType<typeof client.getpermission.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getpermission.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getpermission.post>[0]
            options?: Parameters<typeof client.getpermission.post>[1]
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
    const mutationDefaults = getPostGetpermissionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetresourcepoliciesMutationKey() {
  return ['getresourcepolicies', '/getresourcepolicies', 'POST'] as const
}

export function getPostGetresourcepoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getresourcepolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getresourcepolicies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getresourcepolicies.post>[0]
      options?: Parameters<typeof client.getresourcepolicies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetresourcepoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getresourcepolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetresourcepolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.getresourcepolicies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getresourcepolicies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getresourcepolicies.post>[0]
            options?: Parameters<typeof client.getresourcepolicies.post>[1]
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
    const mutationDefaults = getPostGetresourcepoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetresourceshareassociationsMutationKey() {
  return ['getresourceshareassociations', '/getresourceshareassociations', 'POST'] as const
}

export function getPostGetresourceshareassociationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getresourceshareassociations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getresourceshareassociations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getresourceshareassociations.post>[0]
      options?: Parameters<typeof client.getresourceshareassociations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetresourceshareassociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getresourceshareassociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetresourceshareassociations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getresourceshareassociations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getresourceshareassociations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getresourceshareassociations.post>[0]
            options?: Parameters<typeof client.getresourceshareassociations.post>[1]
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
    const mutationDefaults = getPostGetresourceshareassociationsMutationOptions<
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

export function getPostGetresourceshareinvitationsMutationKey() {
  return ['getresourceshareinvitations', '/getresourceshareinvitations', 'POST'] as const
}

export function getPostGetresourceshareinvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getresourceshareinvitations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getresourceshareinvitations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getresourceshareinvitations.post>[0]
      options?: Parameters<typeof client.getresourceshareinvitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetresourceshareinvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getresourceshareinvitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetresourceshareinvitations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getresourceshareinvitations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getresourceshareinvitations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getresourceshareinvitations.post>[0]
            options?: Parameters<typeof client.getresourceshareinvitations.post>[1]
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
    const mutationDefaults = getPostGetresourceshareinvitationsMutationOptions<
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

export function getPostGetresourcesharesMutationKey() {
  return ['getresourceshares', '/getresourceshares', 'POST'] as const
}

export function getPostGetresourcesharesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getresourceshares.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getresourceshares.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getresourceshares.post>[0]
      options?: Parameters<typeof client.getresourceshares.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetresourcesharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getresourceshares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetresourceshares<
  TError = Exclude<Awaited<ReturnType<typeof client.getresourceshares.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getresourceshares.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getresourceshares.post>[0]
            options?: Parameters<typeof client.getresourceshares.post>[1]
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
    const mutationDefaults = getPostGetresourcesharesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListpendinginvitationresourcesMutationKey() {
  return ['listpendinginvitationresources', '/listpendinginvitationresources', 'POST'] as const
}

export function getPostListpendinginvitationresourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listpendinginvitationresources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listpendinginvitationresources.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listpendinginvitationresources.post>[0]
      options?: Parameters<typeof client.listpendinginvitationresources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListpendinginvitationresourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listpendinginvitationresources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListpendinginvitationresources<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listpendinginvitationresources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listpendinginvitationresources.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listpendinginvitationresources.post>[0]
            options?: Parameters<typeof client.listpendinginvitationresources.post>[1]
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
    const mutationDefaults = getPostListpendinginvitationresourcesMutationOptions<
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

export function getPostListpermissionassociationsMutationKey() {
  return ['listpermissionassociations', '/listpermissionassociations', 'POST'] as const
}

export function getPostListpermissionassociationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listpermissionassociations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listpermissionassociations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listpermissionassociations.post>[0]
      options?: Parameters<typeof client.listpermissionassociations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListpermissionassociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listpermissionassociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListpermissionassociations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listpermissionassociations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listpermissionassociations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listpermissionassociations.post>[0]
            options?: Parameters<typeof client.listpermissionassociations.post>[1]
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
    const mutationDefaults = getPostListpermissionassociationsMutationOptions<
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

export function getPostListpermissionversionsMutationKey() {
  return ['listpermissionversions', '/listpermissionversions', 'POST'] as const
}

export function getPostListpermissionversionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listpermissionversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listpermissionversions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listpermissionversions.post>[0]
      options?: Parameters<typeof client.listpermissionversions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListpermissionversionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listpermissionversions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListpermissionversions<
  TError = Exclude<Awaited<ReturnType<typeof client.listpermissionversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listpermissionversions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listpermissionversions.post>[0]
            options?: Parameters<typeof client.listpermissionversions.post>[1]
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
    const mutationDefaults = getPostListpermissionversionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListpermissionsMutationKey() {
  return ['listpermissions', '/listpermissions', 'POST'] as const
}

export function getPostListpermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listpermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listpermissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listpermissions.post>[0]
      options?: Parameters<typeof client.listpermissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListpermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listpermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListpermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.listpermissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listpermissions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listpermissions.post>[0]
            options?: Parameters<typeof client.listpermissions.post>[1]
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
    const mutationDefaults = getPostListpermissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListprincipalsMutationKey() {
  return ['listprincipals', '/listprincipals', 'POST'] as const
}

export function getPostListprincipalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listprincipals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listprincipals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listprincipals.post>[0]
      options?: Parameters<typeof client.listprincipals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListprincipalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listprincipals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListprincipals<
  TError = Exclude<Awaited<ReturnType<typeof client.listprincipals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listprincipals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listprincipals.post>[0]
            options?: Parameters<typeof client.listprincipals.post>[1]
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
    const mutationDefaults = getPostListprincipalsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListreplacepermissionassociationsworkMutationKey() {
  return [
    'listreplacepermissionassociationswork',
    '/listreplacepermissionassociationswork',
    'POST',
  ] as const
}

export function getPostListreplacepermissionassociationsworkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listreplacepermissionassociationswork.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listreplacepermissionassociationswork.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listreplacepermissionassociationswork.post>[0]
      options?: Parameters<typeof client.listreplacepermissionassociationswork.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListreplacepermissionassociationsworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listreplacepermissionassociationswork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListreplacepermissionassociationswork<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listreplacepermissionassociationswork.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listreplacepermissionassociationswork.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listreplacepermissionassociationswork.post>[0]
            options?: Parameters<typeof client.listreplacepermissionassociationswork.post>[1]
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
    const mutationDefaults = getPostListreplacepermissionassociationsworkMutationOptions<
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

export function getPostListresourcesharepermissionsMutationKey() {
  return ['listresourcesharepermissions', '/listresourcesharepermissions', 'POST'] as const
}

export function getPostListresourcesharepermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listresourcesharepermissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listresourcesharepermissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listresourcesharepermissions.post>[0]
      options?: Parameters<typeof client.listresourcesharepermissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListresourcesharepermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listresourcesharepermissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListresourcesharepermissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listresourcesharepermissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listresourcesharepermissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listresourcesharepermissions.post>[0]
            options?: Parameters<typeof client.listresourcesharepermissions.post>[1]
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
    const mutationDefaults = getPostListresourcesharepermissionsMutationOptions<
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

export function getPostListresourcetypesMutationKey() {
  return ['listresourcetypes', '/listresourcetypes', 'POST'] as const
}

export function getPostListresourcetypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listresourcetypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listresourcetypes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listresourcetypes.post>[0]
      options?: Parameters<typeof client.listresourcetypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListresourcetypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listresourcetypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListresourcetypes<
  TError = Exclude<Awaited<ReturnType<typeof client.listresourcetypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listresourcetypes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listresourcetypes.post>[0]
            options?: Parameters<typeof client.listresourcetypes.post>[1]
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
    const mutationDefaults = getPostListresourcetypesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListresourcesMutationKey() {
  return ['listresources', '/listresources', 'POST'] as const
}

export function getPostListresourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listresources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listresources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listresources.post>[0]
      options?: Parameters<typeof client.listresources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListresourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listresources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListresources<
  TError = Exclude<Awaited<ReturnType<typeof client.listresources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listresources.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listresources.post>[0]
            options?: Parameters<typeof client.listresources.post>[1]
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
    const mutationDefaults = getPostListresourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPromotepermissioncreatedfrompolicyMutationKey() {
  return [
    'promotepermissioncreatedfrompolicy',
    '/promotepermissioncreatedfrompolicy',
    'POST',
  ] as const
}

export function getPostPromotepermissioncreatedfrompolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.promotepermissioncreatedfrompolicy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.promotepermissioncreatedfrompolicy.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[0]
      options?: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPromotepermissioncreatedfrompolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.promotepermissioncreatedfrompolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPromotepermissioncreatedfrompolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.promotepermissioncreatedfrompolicy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.promotepermissioncreatedfrompolicy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[0]
            options?: Parameters<typeof client.promotepermissioncreatedfrompolicy.post>[1]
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
    const mutationDefaults = getPostPromotepermissioncreatedfrompolicyMutationOptions<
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

export function getPostPromoteresourcesharecreatedfrompolicyResourceShareArnMutationKey() {
  return [
    'promoteresourcesharecreatedfrompolicy#resourceShareArn',
    '/promoteresourcesharecreatedfrompolicy#resourceShareArn',
    'POST',
  ] as const
}

export function getPostPromoteresourcesharecreatedfrompolicyResourceShareArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
      >[0]
      options: Parameters<
        (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPromoteresourcesharecreatedfrompolicyResourceShareArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'promoteresourcesharecreatedfrompolicy#resourceShareArn'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPromoteresourcesharecreatedfrompolicyResourceShareArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']>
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
                (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
            >[0]
            options: Parameters<
              (typeof client)['promoteresourcesharecreatedfrompolicy#resourceShareArn']['post']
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
      getPostPromoteresourcesharecreatedfrompolicyResourceShareArnMutationOptions<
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

export function getPostRejectresourceshareinvitationMutationKey() {
  return ['rejectresourceshareinvitation', '/rejectresourceshareinvitation', 'POST'] as const
}

export function getPostRejectresourceshareinvitationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rejectresourceshareinvitation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.rejectresourceshareinvitation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.rejectresourceshareinvitation.post>[0]
      options?: Parameters<typeof client.rejectresourceshareinvitation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRejectresourceshareinvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rejectresourceshareinvitation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRejectresourceshareinvitation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.rejectresourceshareinvitation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.rejectresourceshareinvitation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.rejectresourceshareinvitation.post>[0]
            options?: Parameters<typeof client.rejectresourceshareinvitation.post>[1]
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
    const mutationDefaults = getPostRejectresourceshareinvitationMutationOptions<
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

export function getPostReplacepermissionassociationsMutationKey() {
  return ['replacepermissionassociations', '/replacepermissionassociations', 'POST'] as const
}

export function getPostReplacepermissionassociationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.replacepermissionassociations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.replacepermissionassociations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.replacepermissionassociations.post>[0]
      options?: Parameters<typeof client.replacepermissionassociations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReplacepermissionassociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.replacepermissionassociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReplacepermissionassociations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.replacepermissionassociations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.replacepermissionassociations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.replacepermissionassociations.post>[0]
            options?: Parameters<typeof client.replacepermissionassociations.post>[1]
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
    const mutationDefaults = getPostReplacepermissionassociationsMutationOptions<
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

export function getPostSetdefaultpermissionversionMutationKey() {
  return ['setdefaultpermissionversion', '/setdefaultpermissionversion', 'POST'] as const
}

export function getPostSetdefaultpermissionversionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setdefaultpermissionversion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setdefaultpermissionversion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setdefaultpermissionversion.post>[0]
      options?: Parameters<typeof client.setdefaultpermissionversion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetdefaultpermissionversionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setdefaultpermissionversion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSetdefaultpermissionversion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setdefaultpermissionversion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setdefaultpermissionversion.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setdefaultpermissionversion.post>[0]
            options?: Parameters<typeof client.setdefaultpermissionversion.post>[1]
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
    const mutationDefaults = getPostSetdefaultpermissionversionMutationOptions<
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

export function getPostTagresourceMutationKey() {
  return ['tagresource', '/tagresource', 'POST'] as const
}

export function getPostTagresourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tagresource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tagresource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tagresource.post>[0]
      options?: Parameters<typeof client.tagresource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagresourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagresource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagresource<
  TError = Exclude<Awaited<ReturnType<typeof client.tagresource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tagresource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tagresource.post>[0]
            options?: Parameters<typeof client.tagresource.post>[1]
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
    const mutationDefaults = getPostTagresourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUntagresourceMutationKey() {
  return ['untagresource', '/untagresource', 'POST'] as const
}

export function getPostUntagresourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.untagresource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.untagresource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.untagresource.post>[0]
      options?: Parameters<typeof client.untagresource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUntagresourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.untagresource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUntagresource<
  TError = Exclude<Awaited<ReturnType<typeof client.untagresource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.untagresource.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.untagresource.post>[0]
            options?: Parameters<typeof client.untagresource.post>[1]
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
    const mutationDefaults = getPostUntagresourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateresourceshareMutationKey() {
  return ['updateresourceshare', '/updateresourceshare', 'POST'] as const
}

export function getPostUpdateresourceshareMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateresourceshare.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateresourceshare.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateresourceshare.post>[0]
      options?: Parameters<typeof client.updateresourceshare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateresourceshareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateresourceshare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateresourceshare<
  TError = Exclude<Awaited<ReturnType<typeof client.updateresourceshare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateresourceshare.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateresourceshare.post>[0]
            options?: Parameters<typeof client.updateresourceshare.post>[1]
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
    const mutationDefaults = getPostUpdateresourceshareMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
