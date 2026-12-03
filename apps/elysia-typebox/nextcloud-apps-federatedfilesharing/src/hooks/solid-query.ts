import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getPostIndexPhpAppsFederatedfilesharingCreateFederatedShareMutationKey() {
  return ['index.php', '/index.php/apps/federatedfilesharing/createFederatedShare', 'POST'] as const
}

export function getPostIndexPhpAppsFederatedfilesharingCreateFederatedShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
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
          (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
      >[0]
      options?: Parameters<
        (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpAppsFederatedfilesharingCreateFederatedShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'index.php'
      ].apps.federatedfilesharing.createFederatedShare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndexPhpAppsFederatedfilesharingCreateFederatedShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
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
                (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
            >[0]
            options?: Parameters<
              (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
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
      getPostIndexPhpAppsFederatedfilesharingCreateFederatedShareMutationOptions<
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

export function getPostOcsV2PhpCloudSharesMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares', 'POST'] as const
}

export function getPostOcsV2PhpCloudSharesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.shares.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCloudShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[1]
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
    const mutationDefaults = getPostOcsV2PhpCloudSharesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCloudSharesIdReshareMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/reshare', 'POST'] as const
}

export function getPostOcsV2PhpCloudSharesIdReshareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudSharesIdReshareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .shares(params)
        .reshare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCloudSharesIdReshare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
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
    const mutationDefaults = getPostOcsV2PhpCloudSharesIdReshareMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCloudSharesIdPermissionsMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/permissions', 'POST'] as const
}

export function getPostOcsV2PhpCloudSharesIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudSharesIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .shares(params)
        .permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCloudSharesIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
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
    const mutationDefaults = getPostOcsV2PhpCloudSharesIdPermissionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCloudSharesIdAcceptMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/accept', 'POST'] as const
}

export function getPostOcsV2PhpCloudSharesIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudSharesIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .shares(params)
        .accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCloudSharesIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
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
    const mutationDefaults = getPostOcsV2PhpCloudSharesIdAcceptMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCloudSharesIdDeclineMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/decline', 'POST'] as const
}

export function getPostOcsV2PhpCloudSharesIdDeclineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudSharesIdDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .shares(params)
        .decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCloudSharesIdDecline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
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
    const mutationDefaults = getPostOcsV2PhpCloudSharesIdDeclineMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCloudSharesIdUnshareMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/unshare', 'POST'] as const
}

export function getPostOcsV2PhpCloudSharesIdUnshareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudSharesIdUnshareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .shares(params)
        .unshare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCloudSharesIdUnshare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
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
    const mutationDefaults = getPostOcsV2PhpCloudSharesIdUnshareMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCloudSharesIdRevokeMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/revoke', 'POST'] as const
}

export function getPostOcsV2PhpCloudSharesIdRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudSharesIdRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .shares(params)
        .revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCloudSharesIdRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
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
    const mutationDefaults = getPostOcsV2PhpCloudSharesIdRevokeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCloudSharesIdMoveMutationKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/move', 'POST'] as const
}

export function getPostOcsV2PhpCloudSharesIdMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCloudSharesIdMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].cloud
        .shares(params)
        .move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCloudSharesIdMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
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
    const mutationDefaults = getPostOcsV2PhpCloudSharesIdMoveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
